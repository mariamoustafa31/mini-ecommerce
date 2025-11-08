import { z } from "zod";

export const checkoutSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  country: z.string().min(2, "Country name is required"),
  address: z.string().min(5, "Address must be at least 5 characters long"),
  city: z.string().min(2, "City name is required"),
  phone: z.string().regex(/^(\+?\d{10,15})$/, "Please enter a valid phone number"),
  notes: z.string().max(200, "Notes can't exceed 200 characters").optional(),
});

export type CheckoutSchemaType = z.infer<typeof checkoutSchema>;
