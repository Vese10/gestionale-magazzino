"use client";

import { useInventory } from "@/context/InventoryContext";
import { format } from "date-fns";
import { it } from "date-fns/locale";

export default function MovimentiPage() {
  const { movements } = useInventory();

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Storico Movimenti</h1>

      <div className="rounded-lg border overflow-x-auto bg-white dark:bg-gray-900">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700">
            <tr>
              <th className="text-left p-3">Data</th>
              <th className="text-left p-3">Tipo</th>
              <th className="text-left p-3">SKU</th>
              <th className="text-right p-3">Q.tà</th>
              <th className="text-left p-3">Note</th>
            </tr>
          </thead>
          <tbody>
            {movements.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  Nessun movimento registrato.
                </td>
              </tr>
            ) : (
              movements.map((m) => {
                let badgeClass = "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300";
                if (m.type === "SALE") badgeClass = "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300";
                if (m.type === "RESTOCK") badgeClass = "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300";

                return (
                  <tr key={m.id} className="border-b dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="p-3 text-gray-500 text-xs">
                      {format(new Date(m.date), "dd/MM/yyyy HH:mm", { locale: it })}
                    </td>
                    <td className="p-3">
                      <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${badgeClass}`}>
                        {m.type}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-xs">{m.sku}</td>
                    <td className={`p-3 text-right font-medium ${m.quantity > 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {m.quantity > 0 ? "+" : ""}{m.quantity}
                    </td>
                    <td className="p-3 text-gray-500 text-xs truncate max-w-[200px]">
                      {m.notes || "-"}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
