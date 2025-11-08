"use client";
import { useEffect, useState } from "react";

export function useProductData() {
  const [chartData, setChartData] = useState<
    { name: string; value: number; fill: string }[]
  >([]);

  useEffect(() => {
    const allProducts = JSON.parse(localStorage.getItem("cartList") || "[]");
    const deletedProducts = JSON.parse(localStorage.getItem("deletedProducts") || "[]");

    setChartData([
      { name: "All Products", value: allProducts.length, fill: "#FFA500" },
      { name: "Deleted Products", value: deletedProducts.length, fill: "#FF0000" },
    ]);
  }, []);

  return chartData;
}
