"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiHome, HiArchive, HiChartBar, HiClipboardList } from "react-icons/hi";
import { FaBarcode, FaPlus } from "react-icons/fa";
import Image from "next/image";

const items = [
  { href: "/", label: "Dashboard", icon: HiHome },
  { href: "/magazzino", label: "Magazzino Generale", icon: HiArchive },
  { href: "/movimenti", label: "Storico Movimenti", icon: HiClipboardList },
  { href: "/statistiche", label: "Statistiche di vendita", icon: HiChartBar },
];

export function Sidebar({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void;
  collapsed?: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex h-full w-full flex-col">
      {/* Header */}
      <div className="p-4 border-b dark:border-gray-800 flex items-center gap-2">
        <Image
          src="/logo-gestionale-magazzino.svg"
          alt="Magazzino"
          width={32}
          height={32}
          className="rounded-md object-cover"
        />
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-sm font-semibold leading-tight">
              Gestionale
            </div>
            <div className="text-[11px] text-gray-500">Magazzino</div>
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div
        className={[
          "border-b dark:border-gray-800",
          collapsed ? "p-3" : "p-4",
        ].join(" ")}
      >
        {collapsed ? (
          <div className="flex flex-col items-center gap-3">
            <Link
              href={{ pathname, query: { modal: "add" } }}
              scroll={false}
              onClick={onNavigate}
              className="h-9 w-9 grid place-items-center rounded-full border hover:bg-gray-50 dark:hover:bg-gray-800"
              title="Inserisci prodotto"
              aria-label="Inserisci prodotto"
            >
              <FaPlus />
            </Link>
            <Link
              href={{ pathname, query: { modal: "sell" } }}
              scroll={false}
              onClick={onNavigate}
              className="h-9 w-9 grid place-items-center rounded-full border hover:bg-gray-50 dark:hover:bg-gray-800"
              title="Vendita (barcode)"
              aria-label="Vendita (barcode)"
            >
              <FaBarcode />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={{ pathname, query: { modal: "add" } }}
              scroll={false}
              onClick={onNavigate}
              className="flex items-center justify-center gap-2 rounded-lg border p-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
              title="Inserisci prodotto"
            >
              <FaPlus /> <span>Inserisci</span>
            </Link>
            <Link
              href={{ pathname, query: { modal: "sell" } }}
              scroll={false}
              onClick={onNavigate}
              className="flex items-center justify-center gap-2 rounded-lg border p-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
              title="Vendita (barcode)"
            >
              <FaBarcode /> <span>Vendi</span>
            </Link>
          </div>
        )}
      </div>

      {/* Menu items */}
      <ul className="flex-1 p-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                title={label}
                className={[
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm",
                  active
                    ? "bg-gray-100 dark:bg-gray-800 font-medium"
                    : "hover:bg-gray-50 dark:hover:bg-gray-800",
                  collapsed ? "justify-center" : "",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="text-lg shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      <div className="p-4 text-[11px] text-gray-500 border-t dark:border-gray-800">
        {collapsed ? "v0.1.0" : "v0.1.0 • Mobile-first"}
      </div>
    </nav>
  );
}
