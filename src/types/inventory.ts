export type Product = {
  id: number;
  sku: string;
  name: string;
  barcode?: string;
  qty: number;
  minQty: number;
};

export type MovementType = "SALE" | "RESTOCK" | "ADJUSTMENT" | "RETURN";

export type Movement = {
  id: string; // UUID or similar
  date: string; // ISO string
  type: MovementType;
  sku: string;
  quantity: number; // positive for add, negative for remove
  notes?: string;
};

export interface InventoryService {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | null>;
  addProduct(product: Omit<Product, "id">): Promise<Product>;
  updateProduct(id: number, data: Partial<Product>): Promise<Product>;
  deleteProduct(id: number): Promise<void>;

  // Movements
  getMovements(): Promise<Movement[]>;
  recordMovement(movement: Omit<Movement, "id" | "date">): Promise<Movement>;
}
