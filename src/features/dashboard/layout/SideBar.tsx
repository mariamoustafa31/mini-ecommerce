"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, ShoppingBag, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SideBar = () => {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.clear();
    document.cookie = "userData=; Max-Age=0; path=/;";
    toast("You have been logged out!");
    router.push("/auth/login");
  };

  return (
    <aside
      className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 
                 bg-primary text-white flex flex-col justify-between shadow-lg"
    >


      {/* TOP SECTION */}
      <div>
        <div className="p-6 text-2xl font-bold border-b border-white/30">
          My Dashboard
        </div>

        <nav className="mt-6 space-y-2 p-5">
          <Link href={"/dashboard/product-list"} className="flex items-center py-2 gap-2">
            <ShoppingBag /> Product List
          </Link>
          <Link href={"/dashboard/products-overview"} className="flex items-center py-2 gap-2">
            <LayoutDashboard /> Products Overview
          </Link>
          <Link href={"/dashboard/profile"} className="flex items-center py-2 gap-2">
            <User /> Profile
          </Link>
        </nav>
      </div>

      {/* LOGOUT BUTTON */}
      <div className="p-6 border-t border-white/30">
        <Button
          onClick={handleLogout}
          className="w-full cursor-pointer text-white flex items-center gap-2"
        >
          <LogOut size={18} />
          Logout
        </Button>
      </div>
    </aside>
  );
};

export default SideBar;
