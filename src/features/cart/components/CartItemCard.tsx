"use client";

import { Button } from "@/components/ui";
import { CircleX } from "lucide-react";
import { CartItem } from "@/store/cartSlice";
import { useCart } from "@/features/cart";

/**
 * @fileoverview Component for displaying an individual cart item in the shopping cart.
 *
 * @module CartItemCard
 *
 * @description
 * The `CartItemCard` component renders a single item within the shopping cart view.
 * It displays the product’s image, title, price, and quantity, and provides a button
 * to remove the item from the cart using the `useCart` hook.
 *
 * @component
 * @example
 * ```tsx
 * import CartItemCard from "@/features/cart/components/CartItemCard";
 * import { CartItem } from "@/store/cartSlice";
 *
 * const item: CartItem = {
 *   product: {
 *     id: 1,
 *     title: "Sample Product",
 *     price: 25.99,
 *     images: ["/sample.jpg"]
 *   },
 *   quantity: 2
 * };
 *
 * export default function CartList() {
 *   return <CartItemCard item={item} />;
 * }
 * ```
 *
 * @param {object} props - The component props.
 * @param {CartItem} props.item - The cart item containing product details and quantity.
 *
 * @returns  A styled card displaying product details with a remove button.
 */


interface CartItemCardProps {
  item: CartItem;

}

export default function CartItemCard({ item }: CartItemCardProps) {
  const{removeItem}= useCart()
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-4 p-4 border-b-2">
      {/* Product Info */}
      <div className="flex items-center gap-4 sm:col-span-2">
        <img
          src={item.product.images?.[0] ?? "/fallback.png"}
          alt={item.product.title}
          className="w-20 h-20 object-cover rounded"
        />
        <div className="flex flex-col">
          <h3 className="font-medium text-sm sm:text-base">
            {item.product.title}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            title="remove"
            onClick={() => removeItem(item.product.id)}

            className="text-red-500 cursor-pointer hover:text-red-700 mt-1 self-start"
          >
            <CircleX className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Price */}
      <div className="text-left sm:text-right font-semibold text-sm sm:text-base">
        ${Number(item.product.price)}
      </div>

      {/* Quantity */}
      <div className="text-left sm:text-right font-semibold text-primary text-sm sm:text-base">
        x {item.quantity}
      </div>
    </div>
  );
}
