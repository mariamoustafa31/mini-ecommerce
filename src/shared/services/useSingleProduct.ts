import { Product } from "@/types/Products";
import { useQuery } from "@tanstack/react-query";

async function fetchSingleProduct(productId: string): Promise<Product>{
const res = await fetch(`https://api.escuelajs.co/api/v1/products/${productId}`)
return res.json();
}

export const useSingleProduct = (productId: string) => {
  return useQuery<Product>({
    queryKey: ["singleProduct" , productId],
    queryFn: () => fetchSingleProduct(productId),
  });
};
