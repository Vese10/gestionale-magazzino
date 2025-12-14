import { InventoryService, Movement, Product } from "@/types/inventory";

const PRODUCTS_KEY = "gm_products_v1";
const MOVEMENTS_KEY = "gm_movements_v1";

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

// Helper to simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class LocalInventoryService implements InventoryService {
  private getStored<T>(key: string, defaultVal: T): T {
    if (typeof window === "undefined") return defaultVal;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultVal;
    } catch {
      return defaultVal;
    }
  }

  private setStored<T>(key: string, val: T): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify(val));
  }

  async getProducts(): Promise<Product[]> {
    await delay(300); // Fake latency
    const prods = this.getStored<Product[]>(PRODUCTS_KEY, []);
    if (prods.length === 0) {
        // Initialize if empty
      this.setStored(PRODUCTS_KEY, initialMock);
      return initialMock;
    }
    return prods;
  }

  async getProduct(id: number): Promise<Product | null> {
    await delay(100);
    const prods = this.getStored<Product[]>(PRODUCTS_KEY, []);
    return prods.find((p) => p.id === id) || null;
  }

  async addProduct(product: Omit<Product, "id">): Promise<Product> {
    await delay(300);
    const prods = this.getStored<Product[]>(PRODUCTS_KEY, []);
    const nextId = prods.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const newProduct: Product = { ...product, id: nextId };
    prods.push(newProduct);
    this.setStored(PRODUCTS_KEY, prods);
    return newProduct;
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    await delay(200);
    const prods = this.getStored<Product[]>(PRODUCTS_KEY, []);
    const idx = prods.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Product not found");

    const updated = { ...prods[idx], ...data };
    prods[idx] = updated;
    this.setStored(PRODUCTS_KEY, prods);
    return updated;
  }

  async deleteProduct(id: number): Promise<void> {
    await delay(200);
    let prods = this.getStored<Product[]>(PRODUCTS_KEY, []);
    prods = prods.filter((p) => p.id !== id);
    this.setStored(PRODUCTS_KEY, prods);
  }

  // MOVEMENTS
  async getMovements(): Promise<Movement[]> {
    await delay(300);
    return this.getStored<Movement[]>(MOVEMENTS_KEY, []);
  }

  async recordMovement(movement: Omit<Movement, "id" | "date">): Promise<Movement> {
    await delay(200);
    const moves = this.getStored<Movement[]>(MOVEMENTS_KEY, []);
    const newMove: Movement = {
      ...movement,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    };
    // Prepend to show newest first
    moves.unshift(newMove); 
    this.setStored(MOVEMENTS_KEY, moves);
    return newMove;
  }
}
