"use client";

import { useEffect, useState } from "react";
import { Product } from "@/context/InventoryContext";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (p: Omit<Product, "id">) => void;
};

export default function AddProductModal({ open, onClose, onSubmit }: Props) {
  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [barcode, setBarcode] = useState("");
  const [qty, setQty] = useState<number | "">("");
  const [minQty, setMinQty] = useState<number | "">("");

  useEffect(() => {
    if (open) {
      setSku("");
      setName("");
      setBarcode("");
      setQty("");
      setMinQty("");
    }
  }, [open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!sku.trim() || !name.trim() || qty === "" || minQty === "") return;
    onSubmit({
      sku: sku.trim(),
      name: name.trim(),
      barcode: barcode.trim() || undefined,
      qty: Number(qty),
      minQty: Number(minQty),
    });
    onClose();
  }

  if (!open) {
    return null;
  }

  return (
    <div
      className={[
        "fixed inset-0 z-50 md:z-40",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={[
          "absolute inset-0 bg-black/40 transition-opacity duration-200",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        onClick={onClose}
      />
      <div className="relative z-10 h-full w-full flex items-center justify-center p-3">
        {/* Dialog */}
        <div
          className={[
            "w-full md:w-[520px] rounded-xl border bg-white dark:bg-gray-900 shadow-xl",
            "transition-transform duration-300 ease-out",
            "translate-y-0",
          ].join(" ")}
          role="dialog"
          aria-modal="true"
          aria-label="Inserisci prodotto"
        >
          <div className="p-4 md:p-6">
            <div className="text-base md:text-lg font-semibold mb-4">
              Inserisci prodotto
            </div>
            <form className="space-y-3" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs mb-1">SKU *</label>
                <input
                  className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-xs mb-1">Nome *</label>
                <input
                  className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2">
                  <label className="block text-xs mb-1">Barcode (opz.)</label>
                  <input
                    className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    placeholder="Es. 800000000001"
                  />
                </div>
                <div>
                  <label className="block text-xs mb-1">Q.tà *</label>
                  <input
                    type="number"
                    min={0}
                    className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                    value={qty}
                    onChange={(e) =>
                      setQty(
                        e.target.value === "" ? "" : Number(e.target.value)
                      )
                    }
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs mb-1">
                  Soglia minima (alert) *
                </label>
                <input
                  type="number"
                  min={0}
                  className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                  value={minQty}
                  onChange={(e) =>
                    setMinQty(
                      e.target.value === "" ? "" : Number(e.target.value)
                    )
                  }
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                >
                  Salva
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
