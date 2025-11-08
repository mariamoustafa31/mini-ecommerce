/**
 * @file ProductList.tsx
 * @description
 * A client-side React component that displays the user's shopping cart.  
 * It conditionally renders either an empty-cart message or a list of cart items
 * retrieved from the global cart state managed by `useCart()`.
 *
 * @component
 * @example
 * ```tsx
 * import ProductList from "@/features/cart/components/ProductList";
 *
 * export default function CartPage() {
 *   return <ProductList />;
 * }
 * ```
 *
 * @returns  A responsive cart section showing cart items, total info, and navigation options.
 *
 * @remarks
 * - Uses a custom `useCart()` hook to access the global cart state.
 * - Renders `CartItemCard` for each product in the cart.
 * - If the cart is empty, displays a message with a button that redirects users to the products page.
 * - Styled with Tailwind CSS for responsive and clean layout.
 *
 * @dependencies
 * - `@/features/cart` → Provides `useCart()` hook and `CartItemCard` component.
 * - `@/components/ui` → Provides reusable UI elements like `Button`.
 * - `next/link` → Handles navigation to other pages.
 */
"use client";

import { Button } from "@/components/ui";
import { CartItemCard, useCart } from "@/features/cart";
import Link from "next/link";

export default function ProductList() {
  const { items } = useCart();

  return (
    <section className="min-h-screen container mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-200">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-gray-500 mb-4 text-lg">Your cart is empty.</p>
          <Link href="/shop/products">
            <Button className="px-6 py-2 cursor-pointer">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="border border-gray-200 rounded-xl shadow-sm  p-6">
          <div className="hidden md:grid grid-cols-12 gap-4 border-b border-gray-200 pb-3 mb-4 text-gray-600 text-sm font-semibold">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Price</div>
            <div className="col-span-3 text-center">Quantity</div>
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <CartItemCard key={item.product.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
