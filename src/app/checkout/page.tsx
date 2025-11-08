import CheckOut from "@/features/checkouts/CheckOut";
import React from "react";

export const metadata = {
  title: "Checkout | Verano E-Commerce",
  description:
    "Complete your purchase securely on Verano E-Commerce. Review your cart items, enter your details, and place your order with ease.",
};

const CheckOutPage = () => {
  return (
    <div>
      <CheckOut />
    </div>
  );
};

export default CheckOutPage;
