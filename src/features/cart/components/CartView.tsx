"use client";

import { Button } from "@/components/ui";
import Link from "next/link";
import { useCart, CartSummary, CartItemCard } from "@/features/cart";

/**
 * @fileoverview Displays the main Shopping Cart page, including all cart items and the order summary.
 *
 * @module CartView
 *
 * @description
 * The `CartView` component renders the user's shopping cart.
 * It retrieves the list of cart items from the `useCart` hook and conditionally
 * displays either:
 * - A message and button to browse products if the cart is empty.
 * - Or a detailed list of items (`CartItemCard`) and an order summary (`CartSummary`).
 *
 * @component
 * @example
 * ```tsx
 * import CartView from "@/features/cart/components/CartView";
 *
 * export default function CartPage() {
 *   return <CartView />;
 * }
 * ```
 *
 * @returns  The complete cart page with items and summary.
 *
 * @remarks
 * - Uses `useCart()` to access cart items stored in the Redux store.
 * - Each product in the cart is rendered using the `CartItemCard` component.
 * - The `CartSummary` component on the right displays total cost and checkout button.
 * - If the cart is empty, the user is prompted to browse products via a link to `/shop/products`.
 */

export default function CartView() {
  const { items } = useCart();

  return (
    <main className="min-h-screen container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-gray-500 mb-4">Your cart is empty.</p>
          <Link href="/shop/products">
            <Button className="px-6 cursor-pointer">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 border-2 space-y-4">
            {items.map((item) => (
              <CartItemCard key={item.product.id} item={item} />
            ))}
          </section>

          <CartSummary />
        </div>
      )}
    </main>
  );
}
