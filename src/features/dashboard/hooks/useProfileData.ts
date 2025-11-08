"use client";
import { CheckoutSchemaType } from "@/features/checkouts/schema/checkoutSchema";
import { useEffect, useState } from "react";


export function useProfileData() {
  const [checkoutInfo, setCheckoutInfo] = useState<CheckoutSchemaType>();

  useEffect(() => {
    const data = localStorage.getItem("checkoutData");
    if (data) setCheckoutInfo(JSON.parse(data));
  }, []);

  return checkoutInfo;
}
