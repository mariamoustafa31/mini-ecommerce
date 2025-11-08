"use client";

import React from "react";
import { useCart } from "@/features/cart/hooks/useCart";

/**
 * CheckoutSummary (Right Side)
 * ----------------------------
 * Displays a summary of the user's order:
 * products, quantities, subtotal, shipping, and total price.
 */
const CheckoutSummary = () => {
  const { items, totalPrice } = useCart();

  return (
    <div className=" w-full space-y-4">
      <h2 className="text-2xl font-bold">Your order</h2>

      {/* Header */}
      <div className="flex justify-between font-semibold border-b pb-3">
        <span>Product</span>
        <span>Subtotal</span>
      </div>

      {/* Product List */}
      {items.map((item) => (
        <div key={item.product.id} className="flex justify-between border-b pb-3 text-sm sm:text-base">
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
            <span className="font-medium">{item.product.title}</span>
            <span className="text-gray-500">x {item.quantity}</span>
          </div>
          <span className="font-semibold">${Number(item.product.price) * item.quantity}</span>
        </div>
      ))}

      {/* Summary */}
      <div className="flex justify-between items-center pt-4 border-t font-medium text-gray-800">
        <span>Subtotal</span>
        <span>${totalPrice}</span>
      </div>

      <div className="flex justify-between text-gray-600 text-sm">
        <span>Shipping</span>
        <span className="font-medium">Free</span>
      </div>

      <div className="flex justify-between text-lg font-bold border-t-2 pt-4">
        <span>Total</span>
        <span className="text-primary">${totalPrice}</span>
      </div>
    </div>
  );
};

export default CheckoutSummary;
