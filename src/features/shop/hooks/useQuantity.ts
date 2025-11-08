"use client";
import { useState } from "react";

/**
 * Custom hook to manage product quantity selection logic.
 * @param onChange - Callback triggered whenever the quantity changes.
 * @param initialQty - Optional initial quantity value (defaults to 1).
 * @returns quantity, increase, and decrease handlers.
 */
export function useQuantity(onChange: (qty: number) => void, initialQty: number = 1) {
  const [qty, setQty] = useState(initialQty);

  const increase = () => {
    setQty((prev) => {
      const newQty = prev + 1;
      onChange(newQty);
      return newQty;
    });
  };

  const decrease = () => {
    setQty((prev) => {
      const newQty = prev > 1 ? prev - 1 : 1;
      onChange(newQty);
      return newQty;
    });
  };

  return { qty, increase, decrease };
}
