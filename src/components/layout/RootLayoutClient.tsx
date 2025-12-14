"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import AddProductModal from "@/components/modals/AddProductModal";
import SellProductModal from "@/components/modals/SellProductModal";
import { InventoryProvider, useInventory } from "@/context/InventoryContext";
import { Sidebar } from "./Sidebar";
import { HiMenu } from "react-icons/hi";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  // Tutto ciò che NON dipende da router/searchParams può stare qui
  const [collapsed, setCollapsed] = useState(false);

  // Persistenza preferenza
  useEffect(() => {
    const raw = localStorage.getItem("gm_sidebar_collapsed");
    if (raw === "1") setCollapsed(true);
  }, []);
  useEffect(() => {
    localStorage.setItem("gm_sidebar_collapsed", collapsed ? "1" : "0");
  }, [collapsed]);

  return (
    <div className="min-h-dvh flex bg-[var(--background,white)]">
      {/* Sidebar desktop */}
      <aside
        className={[
          "hidden md:flex shrink-0 border-r bg-white dark:bg-gray-900 dark:border-gray-800 relative transition-[width] duration-200 ease-out",
          collapsed ? "w-18" : "w-64",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="absolute -right-3 top-4 hidden md:flex h-7 w-7 items-center justify-center rounded-full border bg-white dark:bg-gray-900 shadow cursor-pointer"
          aria-label={collapsed ? "Espandi sidebar" : "Comprimi sidebar"}
          aria-pressed={collapsed}
          title={collapsed ? "Espandi" : "Comprimi"}
        >
          {collapsed ? <MdChevronRight /> : <MdChevronLeft />}
        </button>

        <Sidebar collapsed={collapsed} />
      </aside>

      {/* La parte che usa router/searchParams sta in un figlio dentro Suspense */}
      <Suspense fallback={<ContentSkeleton />}>
        <ContentWithRouting>{children}</ContentWithRouting>
      </Suspense>
    </div>
  );
}

function ContentWithRouting({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false); // drawer mobile (right)
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const modal = searchParams.get("modal");
  const addOpen = modal === "add";
  const sellOpen = modal === "sell";

  function cleanModalParam() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("modal");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div className="flex-1 min-w-0">
      {/* Topbar mobile */}
      <header className="md:hidden sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b">
        <div className="flex items-center gap-3 p-3">
          <div className="font-semibold">Gestionale Magazzino</div>
          <div className="flex-1" />
          <button
            onClick={() => setOpen((v) => !v)}
            className={[
              "p-2 rounded-md border",
              "active:scale-95 transition-transform duration-150",
            ].join(" ")}
            aria-label="Apri menu"
            aria-expanded={open}
          >
            <HiMenu className="text-xl" />
          </button>
        </div>
      </header>

      {/* Drawer mobile (RIGHT) */}
      <div
        className={`fixed inset-0 z-40 md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"
          }`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div
          className={[
            "absolute inset-0 bg-black/40 transition-opacity duration-200",
            open ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
        <aside
          className={[
            "absolute right-0 top-0 h-full w-72 bg-white dark:bg-gray-900 shadow-xl p-2",
            "transform transition-transform duration-300 ease-out will-change-transform",
            open ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Menu di Navigazione"
        >
          <Sidebar onNavigate={() => setOpen(false)} />
        </aside>
      </div>

      <InventoryProvider>
        <main className="p-4 md:p-6">{children}</main>
        <GlobalModals
          addOpen={addOpen}
          sellOpen={sellOpen}
          onClose={cleanModalParam}
        />
      </InventoryProvider>
    </div>
  );
}

function GlobalModals({
  addOpen,
  sellOpen,
  onClose,
}: {
  addOpen: boolean;
  sellOpen: boolean;
  onClose: () => void;
}) {
  const { addProduct, sellByBarcode } = useInventory();

  return (
    <>
      <AddProductModal
        open={addOpen}
        onClose={onClose}
        onSubmit={async (p) => {
          await addProduct(p);
          // onClose is handled by the modal itself, or we could handle it here if we changed the modal contract
        }}
      />
      <SellProductModal
        open={sellOpen}
        onClose={onClose}
        onSubmit={async (barcode, qty) => {
          const ok = await sellByBarcode(barcode, qty);
          if (!ok) alert("Barcode non trovato nel magazzino.");
        }}
      />
    </>
  );
}

function ContentSkeleton() {
  // Fallback minimal per 404/SSG
  return <div className="flex-1 min-w-0 p-4 md:p-6" />;
}
