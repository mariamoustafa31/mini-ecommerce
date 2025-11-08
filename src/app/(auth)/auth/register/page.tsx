import Register from "@/features/auth/components/Register";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | Verano E-Commerce",
  description:
    "Create your Verano E-Commerce account to start shopping, track your orders, and enjoy a personalized shopping experience.",
};

export default function RegisterPage(){
    return(
        <>
        <Register/>
        </>
    )
}