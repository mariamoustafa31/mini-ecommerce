"use client";
import React from "react";
import { useQuantity } from "@/features/shop";

/**
 * QuantitySelector UI
 * -------------------
 * Displays a simple + / - quantity counter for product selection.
 */
export default function QuantitySelector({
  onChange,
  initialQty = 1,
}: {
  onChange: (qty: number) => void;
  initialQty?: number;
}) {
  const { qty, increase, decrease } = useQuantity(onChange, initialQty);

  return (
    <div className="flex items-center gap-2 border border-gray-300 px-3 py-2 w-fit rounded-md">
      <button
        type="button"
        onClick={decrease}
        className="text-2xl px-2 hover:text-primary transition-colors"
      >
        -
      </button>
      <span className="text-xl font-semibold w-6 text-center">{qty}</span>
      <button
        type="button"
        onClick={increase}
        className="text-2xl px-2 hover:text-primary transition-colors"
      >
        +
      </button>
    </div>
  );
}
