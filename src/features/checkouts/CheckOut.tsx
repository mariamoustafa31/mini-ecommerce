"use client";

import React from "react";
import { CheckoutFormUI, CheckoutSummary } from "@/features/checkouts";

/**
 * Checkout Page
 * -------------
 * Combines the Checkout Form UI (user details, billing, payment)
 * with the Checkout Summary (cart items, total, etc.)
 */

export default function CheckOut() {
  return (
    <section className="min-h-screen mt-24 px-10 py-10 flex flex-col lg:flex-row gap-10">
      {/* LEFT SIDE - FORM */}
      <div className="flex-1 lg:flex-[2]">
        <CheckoutFormUI />
      </div>

      {/* RIGHT SIDE - ORDER SUMMARY */}
      <div className="border rounded-md p-5 flex-1 lg:flex-[1] shadow-md h-fit">
        <CheckoutSummary />
      </div>
    </section>
  );
}
