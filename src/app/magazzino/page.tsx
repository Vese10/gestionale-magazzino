"use client";

import { useInventory } from "@/context/InventoryContext";
import { useState } from "react";
import { FaTrash, FaSearch, FaMinus, FaPlus } from "react-icons/fa";

export default function MagazzinoPage() {
  const { products, deleteProduct, adjustStock } = useInventory();
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      (p.barcode && p.barcode.includes(search))
  );

  const handleDelete = async (id: number) => {
    if (confirm("Sei sicuro di voler eliminare questo prodotto?")) {
      await deleteProduct(id);
    }
  };

  const handleAdjust = async (sku: string, delta: number) => {
    await adjustStock(sku, delta);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-xl font-semibold">Magazzino Generale</h1>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="pl-10 pr-4 py-2 border rounded-lg text-sm w-full md:w-64 dark:bg-gray-800 dark:border-gray-700"
            placeholder="Cerca SKU, nome, barcode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-lg border overflow-x-auto bg-white dark:bg-gray-900">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700">
            <tr>
              <th className="text-left p-3">SKU</th>
              <th className="text-left p-3">Nome</th>
              <th className="text-center p-3">Q.tà</th>
              <th className="text-right p-3">Min</th>
              <th className="text-center p-3">Stato</th>
              <th className="text-right p-3">Azioni</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">Nessun prodotto trovato.</td>
              </tr>
            ) : filtered.map((r) => {
              const isLow = r.qty <= r.minQty;
              return (
                <tr key={r.id} className="border-b dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="p-3 font-mono text-xs">{r.sku}</td>
                  <td className="p-3">
                    <div className="font-medium">{r.name}</div>
                    {r.barcode && <div className="text-[10px] text-gray-400">{r.barcode}</div>}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleAdjust(r.sku, -1)}
                        className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500"
                        title="-1"
                      >
                        <FaMinus className="text-[10px]" />
                      </button>
                      <span className="font-semibold w-8 text-center">{r.qty}</span>
                      <button
                        onClick={() => handleAdjust(r.sku, 1)}
                        className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500"
                        title="+1"
                      >
                        <FaPlus className="text-[10px]" />
                      </button>
                    </div>
                  </td>
                  <td className="p-3 text-right text-gray-500">{r.minQty}</td>
                  <td className="p-3 text-center">
                    <span
                      className={[
                        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium border",
                        isLow
                          ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-900/50"
                          : "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-900/50",
                      ].join(" ")}
                    >
                      {isLow ? "Sotto scorta" : "OK"}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                      title="Elimina"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
