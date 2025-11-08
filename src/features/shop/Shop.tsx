'use client'
import React, { useState } from "react";
import CategorySection from "./components/categories/CategorySection";
import AllProducts from "./components/products/AllProducts";



export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  return (
    <section className="flex gap-8 px-6 pt-20 min-h-screen">

      <aside className="w-1/5 border-r-2 ">
        <CategorySection selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      </aside>


      <main className="flex-1">
        <AllProducts selectedCategory={selectedCategory} />
      </main>
    </section>
  );
};


