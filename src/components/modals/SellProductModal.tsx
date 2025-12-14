"use client";

import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (barcode: string, qty?: number) => void;
};

export default function SellProductModal({ open, onClose, onSubmit }: Props) {
  const [barcode, setBarcode] = useState("");
  const [qty, setQty] = useState<number | "">("");

  useEffect(() => {
    if (open) {
      setBarcode("");
      setQty(1);
    }
  }, [open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!barcode.trim()) return;
    onSubmit(barcode.trim(), qty === "" ? 1 : Number(qty));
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
            "w-full md:w-[440px] rounded-xl border bg-white dark:bg-gray-900 shadow-xl",
            "transition-transform duration-300 ease-out",
            "translate-y-0",
          ].join(" ")}
          role="dialog"
          aria-modal="true"
          aria-label="Vendita prodotto"
        >
          <div className="p-4 md:p-6">
            <div className="text-base md:text-lg font-semibold mb-4">
              Vendita prodotto
            </div>
            <form className="space-y-3" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs mb-1">Barcode *</label>
                <input
                  className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  placeholder="Scannerizza o digita il barcode"
                  autoFocus
                  required
                />
                <p className="text-[11px] text-gray-500 mt-1">
                  Suggerimento: la maggior parte degli scanner invia i tasti
                  come input + Invio.
                </p>
              </div>
              <div>
                <label className="block text-xs mb-1">Q.tà</label>
                <input
                  type="number"
                  min={1}
                  className="w-full rounded border px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
                  value={qty}
                  onChange={(e) =>
                    setQty(e.target.value === "" ? "" : Number(e.target.value))
                  }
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
                  Registra vendita
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
