"use client";

import { useRouter } from "next/navigation";
import { getCookie } from "cookies-next";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema, CheckoutSchemaType } from "@/features/checkouts";



/**
 * Custom hook for handling checkout logic — form management, cookie validation, and navigation.
 * @returns {object} Functions and handlers for checkout form.
 */
export function useCheckout() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } 
  = useForm<CheckoutSchemaType>({
      resolver: zodResolver(checkoutSchema),
      mode: "onChange",
    });

  const onSubmit = async (data: CheckoutSchemaType) => {
    const userData = await getCookie("userData");

    if (!userData) {
      toast("Please log in before placing an order.")
      router.push("/auth/login");
      return;
    }

    const parsedUser = JSON.parse(userData as string);

    if (parsedUser.email !== data.email) {
      toast("The email you entered does not match your logged-in account.")
      return;
    }

    localStorage.setItem("checkoutData", JSON.stringify(data));

    toast("Order placed successfully!")
    router.push("/dashboard/products-overview");
  };

  return { register, handleSubmit, onSubmit, errors };
}
