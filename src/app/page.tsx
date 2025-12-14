"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaBarcode, FaPlus, FaBoxOpen } from "react-icons/fa";

export default function DashboardPage() {
  // Simuliamo un "barcode reader" (la maggior parte invia keystrokes + Enter)
  const [barcode, setBarcode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    // autofocus su mobile/desktop
    inputRef.current?.focus();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      {/* Quick actions (mobile-first: grid 2 col) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <button
          className="rounded-lg border p-4 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
          onClick={() => router.push("?modal=add", { scroll: false })}
        >
          <FaPlus /> Inserisci prodotto
        </button>
        <button
          className="rounded-lg border p-4 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
          onClick={() => router.push("?modal=sell", { scroll: false })}
        >
          <FaBarcode /> Vendita (barcode)
        </button>
        <a
          href="/magazzino"
          className="rounded-lg border p-4 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <FaBoxOpen /> Magazzino
        </a>
        <a
          href="/movimenti"
          className="rounded-lg border p-4 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          📋 Movimenti
        </a>
        <a
          href="/statistiche"
          className="rounded-lg border p-4 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          📈 Statistiche
        </a>
      </div>
    </div>
  );
}
