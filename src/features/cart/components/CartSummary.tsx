"use client";
import { Button } from "@/components/ui";
import { useRouter } from "next/navigation";
import { useCart } from "@/features/cart";

/**
 * @fileoverview Displays a summary of the user's cart, including subtotal and shipping details.
 *
 * @module CartSummary
 *
 * @description
 * The `CartSummary` component provides an overview of the current order total and 
 * a checkout action. It retrieves the total price dynamically from the `useCart` hook 
 * and offers a button to navigate to the checkout page.
 *
 * @component
 * @example
 * ```tsx
 * import CartSummary from "@/features/cart/components/CartSummary";
 *
 * export default function CartPage() {
 *   return (
 *     <div className="flex justify-end">
 *       <CartSummary />
 *     </div>
 *   );
 * }
 * ```
 *
 * @returns  A sidebar component summarizing the cart total with a checkout button.
 *
 * @remarks
 * - The `totalPrice` is computed inside the `useCart` hook by multiplying each product’s price and quantity.
 * - Clicking **“Proceed to Checkout”** navigates to the `/checkout` route using Next.js router.
 */


export default function CartSummary() {
  const {totalPrice} = useCart()
  const router = useRouter();

  return (
    <aside className="p-6 border-2  h-fit">
      <h4 className="text-xl font-semibold mb-4">Order Summary</h4>

      <div className="flex justify-between mb-3">
        <span className="text-sm text-gray-600">Subtotal</span>
        <span className="font-bold">${totalPrice}</span>
      </div>

      <div className="flex justify-between mb-6">
        <span className="text-sm text-gray-600">Shipping</span>
        <span className="font-medium text-gray-700">Free</span>
      </div>

      <div className="border-t pt-4">
        <Button
          onClick={() => router.push("/checkout")}
          title="checkout"
          className="cursor-pointer w-full"
        >
          Proceed to Checkout
        </Button>
      </div>
    </aside>
  );
}
