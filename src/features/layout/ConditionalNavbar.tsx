"use client";

import { usePathname } from "next/navigation";
import AuthNavbar from "../auth/layout/AuthNavbar";
import Navbar from "@/features/layout/Navbar";

export default function ConditionalNavbar() {
  const pathname = usePathname() ?? "";

  const isAuthRoute = pathname.startsWith("/auth") || pathname.startsWith("/dashboard")

  return isAuthRoute ? <AuthNavbar /> : <Navbar />;
}

