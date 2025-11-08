"use client";

import { Product } from "@/types/Products";
import { useQuery } from "@tanstack/react-query";

async function fetchBestProduct(): Promise<Product[]> {
  const res = await fetch(`https://api.escuelajs.co/api/v1/products`);
  return res.json();
}

export const useProducts = () => {
  return useQuery<Product[]>({
    queryKey: ["bestproducts"],
    queryFn: fetchBestProduct,
  });
};
