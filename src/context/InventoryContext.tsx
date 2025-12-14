"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { InventoryService, Movement, Product } from "@/types/inventory";
import { LocalInventoryService } from "@/services/LocalInventoryService";

type InventoryContextType = {
  products: Product[];
  loading: boolean;
  addProduct: (p: Omit<Product, "id">) => Promise<void>;
  sellByBarcode: (barcode: string, amount?: number) => Promise<boolean>;
  adjustStock: (sku: string, delta: number) => Promise<boolean>;
  reloadFromStorage: () => Promise<void>;
  // New methods
  updateProduct: (id: number, data: Partial<Product>) => Promise<void>;
  deleteProduct: (id: number) => Promise<void>;
  movements: Movement[];
};

const InventoryContext = createContext<InventoryContextType | null>(null);

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [loading, setLoading] = useState(true);

  // Instantiate service once. In a real app this might come from a DI container or env var.
  const service: InventoryService = useMemo(() => new LocalInventoryService(), []);

  const refresh = async () => {
    setLoading(true);
    try {
      const [p, m] = await Promise.all([
        service.getProducts(),
        service.getMovements(),
      ]);
      setProducts(p);
      setMovements(m);
    } catch (err) {
      console.error("Failed to load inventory", err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    refresh();
  }, [service]);

  const api = useMemo<InventoryContextType>(
    () => ({
      products,
      movements,
      loading,
      addProduct: async (p) => {
        await service.addProduct(p);
        await refresh();
      },
      updateProduct: async (id, data) => {
        await service.updateProduct(id, data);
        await refresh();
      },
      deleteProduct: async (id) => {
        await service.deleteProduct(id);
        await refresh();
      },
      sellByBarcode: async (barcode, amount = 1) => {
        const product = products.find((p) => p.barcode === barcode);
        if (!product) return false;

        const newQty = Math.max(0, product.qty - amount);

        // 1. Update product
        await service.updateProduct(product.id, { qty: newQty });

        // 2. Record movement
        if (amount > 0) {
          await service.recordMovement({
            sku: product.sku,
            type: "SALE",
            quantity: -amount,
            notes: `Barcode sale: ${barcode}`
          });
        }

        await refresh();
        return true;
      },
      adjustStock: async (sku, delta) => {
        const product = products.find((p) => p.sku === sku);
        if (!product) return false;

        const newQty = Math.max(0, product.qty + delta);

        await service.updateProduct(product.id, { qty: newQty });

        await service.recordMovement({
          sku: product.sku,
          type: delta > 0 ? "RESTOCK" : "ADJUSTMENT",
          quantity: delta,
          notes: "Manual adjustment"
        });

        await refresh();
        return true;
      },
      reloadFromStorage: refresh,
    }),
    [products, movements, loading, service]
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
