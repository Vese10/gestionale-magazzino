"use client";

import { useInventory } from "@/context/InventoryContext";

export default function MagazzinoPage() {
  // Dati finti per MVP
  const { products } = useInventory();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Magazzino Generale</h1>

      <div className="rounded-lg border overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="text-left p-3">SKU</th>
              <th className="text-left p-3">Nome</th>
              <th className="text-right p-3">Q.tà</th>
              <th className="text-right p-3">Min</th>
              <th className="text-right p-3">Alert</th>
            </tr>
          </thead>
          <tbody>
            {products.map((r) => {
              const isLow = r.qty <= r.minQty;
              return (
                <tr key={r.id} className="border-t dark:border-gray-800">
                  <td className="p-3">{r.sku}</td>
                  <td className="p-3">{r.name}</td>
                  <td className="p-3 text-right">{r.qty}</td>
                  <td className="p-3 text-right">{r.minQty}</td>
                  <td className="p-3 text-right">
                    <span
                      className={[
                        "inline-flex items-center rounded-full px-2 py-0.5 text-xs",
                        isLow
                          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
                      ].join(" ")}
                    >
                      {isLow ? "Sotto scorta" : "OK"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-500">
        (MVP) Dati mock. In seguito: CRUD prodotti, barcode, scanning, import
        iniziale, sync WooCommerce.
      </p>
    </div>
  );
}
