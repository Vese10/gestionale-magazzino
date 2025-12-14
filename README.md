# Gestionale Magazzino (Warehouse Management System)

A lightweight, mobile-first warehouse management application built with Next.js 15. This application allows users to track inventory, simulate barcode scanning for sales, manage stock movements, and view statistics.

It is designed with a **Service Layer Architecture** to allow easy migration from LocalStorage (current) to a real Database (future) without rewriting the UI.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture & Data Model](#architecture--data-model)
- [Getting Started](#getting-started)
- [How to Integrate a Real Database](#how-to-integrate-a-real-database)

## Features

### Core
- **Dashboard**: Quick access to primary actions (Add Product, Scan & Sell, View Inventory, Statistics).
- **Inventory Management**:
  - **Search & Filter**: Real-time filtering by SKU, Name, or Barcode.
  - **Quick Adjust**: Increment/Decrement stock directly from the list.
  - **CRUD**: Create, Edit (qty), and Delete products.
  - **Alerts**: Visual indicators for low stock (`minQty`).
- **Barcode Simulation**: Input field to simulate barcode scanner input (or manual entry) to quickly trigger sales.
- **Movements History**: Full audit trail of all stock changes (Sales, Restocks, Adjustments) with timestamps.

### Technical
- **Service Layer Pattern**: Data access is abstracted behind an interface.
- **Offline-First (Current)**: Uses `localStorage` via a mock service, allowing persistence on a single device.
- **Mobile-First UI**: Optimized for touch interaction with drawers and large targets.

## Tech Stack

- **Framework**: [Next.js 15.5](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Charts**: [Chart.js](https://www.chartjs.org/)
- **Utils**: `date-fns` for date formatting.

## Project Structure

```
src/
├── app/                  # App Router pages
│   ├── movimenti/        # History page
│   ├── magazzino/        # Inventory management
│   └── ...
├── components/           # UI Components
│   ├── modals/           # Add/Sell modals
│   └── layout/           # Sidebar, Wrappers
├── context/              # Global State (React Context)
├── services/             # Data Access Layer (The backend adapter)
│   └── LocalInventoryService.ts  # Implementation using LocalStorage
└── types/                # Shared TypeScript interfaces
    └── inventory.ts      # Product, Movement, InventoryService interfaces
```

## Architecture & Data Model

The app uses a **Service Repository Pattern**. The UI never talks to `localStorage` directly; it talks to `InventoryService`.

### Core Types (`src/types/inventory.ts`)

```typescript
type Product = {
  id: number;
  sku: string;
  name: string;
  barcode?: string;
  qty: number;
  minQty: number;
};

type Movement = {
  id: string;
  date: string; // ISO
  type: "SALE" | "RESTOCK" | "ADJUSTMENT" | "RETURN";
  sku: string;
  quantity: number;
};
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## How to Integrate a Real Database

The application is "Database Ready". To switch from LocalStorage to a real DB (e.g., Supabase, Firebase, or a custom API), follow these steps:

1.  **Create a new Service**:
    Create a new file `src/services/SupabaseInventoryService.ts` (or `ApiInventoryService.ts`) that implements the `InventoryService` interface.

    ```typescript
    // src/services/SupabaseInventoryService.ts
    import { InventoryService, Product, Movement } from "@/types/inventory";
    // import supabase client...

    export class SupabaseInventoryService implements InventoryService {
      async getProducts(): Promise<Product[]> {
        // const { data } = await supabase.from('products').select('*');
        // return data;
      }
      // Implement all other methods (addProduct, recordMovement, etc.)
    }
    ```

2.  **Swap the Service in Context**:
    Open `src/context/InventoryContext.tsx` and change the instantiation.

    ```typescript
    // src/context/InventoryContext.tsx
    
    // CHANGE THIS:
    // import { LocalInventoryService } from "@/services/LocalInventoryService";
    
    // TO THIS:
    import { SupabaseInventoryService } from "@/services/SupabaseInventoryService";

    export function InventoryProvider(...) {
      // ...
      // CHANGE THIS:
      // const service = useMemo(() => new LocalInventoryService(), []);
      
      // TO THIS:
      const service = useMemo(() => new SupabaseInventoryService(), []);
      // ...
    }
    ```

3.  **Done!** The entire UI will now work with your real database without changing a single React component.
