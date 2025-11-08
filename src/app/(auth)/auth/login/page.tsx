import Login from "@/features/auth/components/Login";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | Verano E-Commerce",
  description:
    "Sign in to your Verano E-Commerce account to manage your orders, track deliveries, and continue shopping securely.",
};

export default function LoginPage() {
  return (
    <>
    <Login/>
    </>
  );
}
