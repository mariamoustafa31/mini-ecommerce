# 🛒 Shop Section

This directory contains the core logic and UI layer for the **Shop/Product** module of the Mini E-commerce application.

---

## 🚀 Overview

The Shop section is responsible for:

- Displaying products with category-based filtering
- Showing product details dynamically
- Managing **"Add to Cart"** interactions
- Ensuring responsive and accessible UI

---

## 📂 Folder Structure

| Folder        | Description |
|--------------|------------|
| `components/` | Reusable UI components for product listing and product details |
| `hooks/`      | Custom React hooks for managing product logic and cart actions |
| `services/`   | API handlers and data-fetching utilities |
| `types/`      | TypeScript types and interfaces for products, categories, and responses |

---

## 📦 Usage

Import components or hooks from the Shop module in your application:

```tsx
import { ProductList, ProductDetails, useProductDetails } from "@/features/shop";
