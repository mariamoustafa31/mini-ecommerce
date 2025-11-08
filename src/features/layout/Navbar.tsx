"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CircleUserRound, Menu, X } from "lucide-react";
import { ModeToggle } from "@/shared";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SheetCart from "../cart/components/SheetCart";
import { Button } from "@/components/ui";

const slidedownVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

useEffect(() => {
  
  if (
    pathname.startsWith("/shop") ||
    pathname === "/cart" ||
    pathname === "/checkout"
  ) {
    setScrolled(true);
    return; 
  }

  const handleScroll = () => {
    if (window.scrollY > 100) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [pathname]);


  return (
    <header
      className={`nav-section fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/60 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={slidedownVariants}
        className="flex justify-between items-center px-14"
      >
        {/* logo */}
        <div className="text-2xl font-bold text-white">
          <Link href="/">
            <span className="text-4xl text-primary">V</span>erano
          </Link>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-6 text-white text-lg font-medium">
          <Link title="home" href="/" className="hover:text-primary transition">Home</Link>
          <Link title="Shop" href="/shop/products" className="hover:text-primary transition">Shop</Link>
          <Link title="About" href="/about" className="hover:text-primary transition">About</Link>
          <Link title="Contact" href="/contact" className="hover:text-primary transition">Contact</Link>
        </nav>
{/* Right Side Actions */}
        <div className="flex items-center space-x-4 text-white">
          <ModeToggle />
          <SheetCart/>
          <Link href="/auth/login" className="text-primary">
            <CircleUserRound />
          </Link>

          {/* Mobile Menu Button */}
          <Button className="md:hidden focus:outline-none"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu">
            {menuOpen? <X size={28}/> : <Menu size={28}/>}
          </Button>
        </div>
      </motion.div>
      
      {/* Mobile Menu */}

        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-primary/80 backdrop-blur-md text-white text-center space-y-4 py-6 mt-2 shadow-lg"
          >
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-primary transition"
            >
              Home
            </Link>
            <Link
              href="/shop/products"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-primary transition"
            >
              Shop
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-primary transition"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-primary transition"
            >
              Contact
            </Link>
          </motion.nav>
        )}

    </header>
  );
};

export default Navbar;
