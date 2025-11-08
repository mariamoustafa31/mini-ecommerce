"use client";

import { Button, Input } from "@/components/ui";
import { LockKeyhole } from "lucide-react";
import { useCheckout } from "@/features/checkouts";


/**
 * CheckoutFormUI (Left Side)
 * --------------------------
 * Renders the checkout form for user information, billing details, and payment instructions.
 * Uses react-hook-form for validation and submission handling.
 */
export default function CheckoutFormUI() {
  const { register, handleSubmit, onSubmit, errors } = useCheckout();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex-1 lg:flex-[2]">
      <h2 className="text-3xl my-4 font-bold">Customer Information</h2>
      <div className="border-b pb-4">
        <Input
          {...register("email")}
          type="email"
          placeholder="Username or Email Address *"
          className="w-full border border-primary rounded-none p-3"
          
        />
        {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
      </div>

      <h2 className="text-3xl font-bold my-4">Billing details</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input {...register("firstName")} placeholder="First name *" className="border border-primary rounded-none p-3"  />
        {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}
        <Input {...register("lastName")} placeholder="Last name *" className="border border-primary rounded-none p-3"  />
        {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName.message}</p>
            )}
        <Input {...register("country")} placeholder="Country *" className="border border-primary p-3 rounded-none col-span-2"  />
        {errors.country && (
              <p className="text-red-500 text-sm">{errors.country.message}</p>
            )}
        <Input {...register("address")} placeholder="Street Address *" className="border border-primary p-3 rounded-none col-span-2"  />
        {errors.address && (
              <p className="text-red-500 text-sm">{errors.address.message}</p>
            )}
        <Input {...register("city")} placeholder="Town / City *" className="border border-primary p-3 rounded-none col-span-2"  />
        {errors.city && (
              <p className="text-red-500 text-sm">{errors.city.message}</p>
            )}
        <Input {...register("phone")} placeholder="Phone *" className="border border-primary p-3 rounded-none col-span-2"  />
        {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone.message}</p>
            )}

        <h1 className="text-3xl font-bold my-4 col-span-2">Additional information</h1>
        <textarea {...register("notes")} className="col-span-2 border border-primary p-2" placeholder="Notes about your order" />
        {errors.notes && (
              <p className="text-red-500 text-sm">{errors.notes.message}</p>
            )}
      </div>

      <div>
        <h1 className="text-3xl font-bold my-4">Payment</h1>
        <p className="container p-2 border-t-2 ">
          * Make your payment directly into our bank account. Please use your Order ID as the payment reference.
          Your order will not be shipped until the funds have cleared.
        </p>
        <Button type="submit" className="uppercase cursor-pointer my-5 w-full rounded-full h-12">
          <LockKeyhole /> Place Order
        </Button>
      </div>
    </form>
  );
}
