"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Product = {
  id: number;
  sku: string;
  name: string;
  barcode?: string;
  qty: number;
  minQty: number;
};

type InventoryContextType = {
  products: Product[];
  addProduct: (p: Omit<Product, "id">) => void;
  sellByBarcode: (barcode: string, amount?: number) => boolean;
  adjustStock: (sku: string, delta: number) => boolean;
  reloadFromStorage: () => void;
};

const InventoryContext = createContext<InventoryContextType | null>(null);

const LS_KEY = "gm_inventory_v1";

const initialMock: Product[] = [
  {
    id: 1,
    sku: "A4-80G",
    name: "Risam A4 80gr",
    qty: 120,
    minQty: 50,
    barcode: "800000000001",
  },
  {
    id: 2,
    sku: "SPIR-21",
    name: "Spirali 21mm nere",
    qty: 18,
    minQty: 20,
    barcode: "800000000021",
  },
  {
    id: 3,
    sku: "COV-A4N",
    name: "Copertine A4 nere",
    qty: 8,
    minQty: 15,
    barcode: "800000000031",
  },
  {
    id: 4,
    sku: "TON-B402",
    name: "Toner Brother B402",
    qty: 3,
    minQty: 2,
    barcode: "800000000041",
  },
];

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  // bootstrap da localStorage o mock
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        setProducts(JSON.parse(raw));
      } else {
        setProducts(initialMock);
        localStorage.setItem(LS_KEY, JSON.stringify(initialMock));
      }
    } catch {
      setProducts(initialMock);
    }
  }, []);

  // persist
  useEffect(() => {
    if (products.length) {
      localStorage.setItem(LS_KEY, JSON.stringify(products));
    }
  }, [products]);

  function nextId(arr: Product[]) {
    return arr.reduce((max, p) => (p.id > max ? p.id : max), 0) + 1;
  }

  const api = useMemo<InventoryContextType>(
    () => ({
      products,
      addProduct: (p) => {
        setProducts((prev) => {
          const newP: Product = { id: nextId(prev), ...p };
          return [...prev, newP];
        });
      },
      sellByBarcode: (barcode, amount = 1) => {
        let found = false;
        setProducts((prev) =>
          prev.map((p) => {
            if (p.barcode && p.barcode === barcode) {
              found = true;
              const newQty = Math.max(0, p.qty - amount);
              return { ...p, qty: newQty };
            }
            return p;
          })
        );
        return found;
      },
      adjustStock: (sku, delta) => {
        let changed = false;
        setProducts((prev) =>
          prev.map((p) => {
            if (p.sku === sku) {
              changed = true;
              return { ...p, qty: Math.max(0, p.qty + delta) };
            }
            return p;
          })
        );
        return changed;
      },
      reloadFromStorage: () => {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) setProducts(JSON.parse(raw));
      },
    }),
    [products]
  );

  return (
    <InventoryContext.Provider value={api}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx)
    throw new Error("useInventory must be used within InventoryProvider");
  return ctx;
}
