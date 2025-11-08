"use client";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Badge,
  Button,
  
} from "@/components/ui"
import { ShoppingCart, CircleX } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/features/cart";
import { QuantitySelector } from "@/features/shop";
import { useDispatch } from "react-redux";
import { updateQuantity } from "@/store/cartSlice";

/**
 * @fileoverview A cart drawer component that allows users to preview, remove items, and proceed to checkout or view the full cart.
 *
 * @module SheetCart
 *
 * @description
 * The `SheetCart` component provides a **slide-out cart drawer** using the `Sheet` UI from `@/components/ui`.
 * It displays all items currently in the user's cart, fetched via the `useCart` hook, and allows:
 * - Viewing cart item details (image, title, quantity, and price)
 * - Removing individual items
 * - Viewing total cost
 * - Navigating to the checkout or full cart page
 *
 * @component
 * @example
 * ```tsx
 * import SheetCart from "@/features/cart/components/SheetCart";
 *
 * export default function Navbar() {
 *   return (
 *     <header className="flex justify-end p-4">
 *       <SheetCart />
 *     </header>
 *   );
 * }
 * ```
 *
 * @returns  A button-triggered slide-out cart drawer with cart summary and navigation actions.
 *
 * @remarks
 * - Uses `useCart()` to access cart state (items, total price, and total items).
 * - `removeItem(id)` removes a specific product from the cart.
 * - The `Badge` component dynamically shows the total item count beside the cart icon.
 * - Clicking **Checkout** redirects to `/checkout`, while **View Cart** navigates to `/cart`.
 *
 * @see {@link useCart} for cart state management and logic.
 */


export default function SheetCart() {
  const { items, totalItems, totalPrice, removeItem } = useCart();
  const router = useRouter();
  const dispatch = useDispatch();

  return (
    <Sheet >
      <div className="relative">
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="bg-transparent hover:bg-transparent hover:text-primary">
            <ShoppingCart className="!h-6 !w-6" />
            <Badge className="absolute -top-2 -right-2 h-5 min-w-5 flex items-center justify-center rounded-full px-1 text-[10px] font-bold">
              {totalItems}
            </Badge>
          </Button>
        </SheetTrigger>
      </div>

      <SheetContent>
        <SheetHeader>
          <SheetTitle className="border-b-2 py-2">Review Your Cart</SheetTitle>
        </SheetHeader>

        <div className="p-2 space-y-2 overflow-auto">
          {items.length === 0 && <p className="text-gray-500">Your cart is empty.</p>}

          {items.map((item) => (
            <div key={item.product.id} className="flex items-center justify-between border-b pb-3">
              <img
                src={item.product.images?.[0]}
                alt={item.product.title}
                className="w-16 h-16 object-cover rounded"
              />

              <div className="flex-1 px-4">
                <h3 className="font-medium">{item.product.title}</h3>
                <div className="flex items-center gap-2">
<QuantitySelector
                    initialQty={item.quantity}
                    onChange={(qty) =>
                      dispatch(updateQuantity({ id: item.product.id, quantity: qty }))
                    }
                  />

                  <p className="text-sm text-gray-500">${item.product.price}</p>
                </div>
              </div>

              <Button className="rounded-full !w-2 !h-6" onClick={() => removeItem(item.product.id)}>
                <CircleX />
              </Button>
            </div>
          ))}
        </div>

    <SheetFooter>
                {items.length > 0 && (
          <div className="flex justify-between font-bold text-lg border-t py-3">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>
        )}
        
 <Button onClick={() => router.push("/checkout")} className=" m-2 rounded-full uppercase cursor-pointer">
          checkout
        </Button>
        <Button onClick={() => router.push("/cart")} className=" m-2 rounded-full uppercase cursor-pointer">
          View Cart
        </Button>
      </SheetFooter>

      </SheetContent>
    </Sheet>
  );
}
