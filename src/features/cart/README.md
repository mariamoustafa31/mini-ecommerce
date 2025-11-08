# 🛒 Cart Page – Mini E-commerce Web App

This module represents the **Cart Page** in the Mini E-commerce Web App.  
It displays all the products added to the user’s cart, allows them to review quantities and prices, remove items, and proceed to checkout.

---

## 📁 Folder Structure

features/cart/
│
├── components/
│ ├── CartItemCard.tsx # Displays a single cart item (image, title, price, quantity, remove button)
│ ├── CartSummary.tsx # Shows order summary (subtotal, shipping, checkout button)
│ ├── CartView.tsx # Main layout combining item list and summary
│ ├── SheetCart.tsx # Slide-out cart drawer from the navbar
│
├── hooks/
│ └── useCart.ts # Custom hook to manage cart state using Redux
│
├── index.ts # Re-exports all cart components for clean imports
│
└── page.tsx (or Cart.tsx) # The Cart page that renders the full cart view

markdown
Copy code

---

## 🚀 Features

- View all items currently in the cart  
- Remove items directly from the cart  
- View subtotal and free shipping details  
- Navigate to **Checkout** or return to **Products**  
- Real-time updates using **Redux Toolkit** and the custom `useCart()` hook  
- Responsive and modern UI built with **Tailwind CSS** and **shadcn/ui**

---

## 🧩 Components Overview

### `CartView`
- Renders a grid with cart items on the left and order summary on the right.
- If the cart is empty, displays a message and a “Browse Products” button.

### `CartItemCard`
- Displays individual item details: product image, name, price, and quantity.
- Includes a remove button (❌) to delete the item from the cart.

### `CartSummary`
- Shows subtotal, shipping info, and total price.
- Contains a “Proceed to Checkout” button linking to `/checkout`.

### `SheetCart`
- Slide-out cart drawer (used in the Navbar).
- Displays quick cart overview with remove buttons and total price.
- Includes buttons to **View Cart** or **Checkout**.

### `useCart` Hook
- Provides cart logic and state management:
  - `items`: Array of cart items
  - `totalItems`: Total number of items
  - `totalPrice`: Total cart value
  - `removeItem(id)`: Removes item by ID
  - `addItem(product)`: Adds item to cart

---

## 📦 Usage

To use the Cart page:

```tsx
"use client";
import Cart from "@/features/cart/Cart";

export default function CartPage() {
  return <Cart />;
}
