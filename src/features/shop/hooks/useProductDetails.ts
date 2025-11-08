import { useSingleProduct } from "@/shared";
import { addCart } from "@/store/cartSlice";
import { useState } from "react";
import { useDispatch } from "react-redux";

/**
 * useProductDetails - Custom hook to fetch a single product
 * and provide cart interaction logic.
 *
 * @param productId - The ID of the product to fetch.
 *
 * @returns An object containing:
 * - `product`: The fetched product data or `undefined` if not loaded.
 * - `isLoading`: Boolean indicating if the product data is being fetched.
 * - `isError`: Boolean indicating if an error occurred while fetching.
 * - `handleAddToCart`: Function that dispatches the product to the cart if available.
 *
 * @example
 * ```tsx
 * const { product, isLoading, isError, handleAddToCart } = useProductDetails("1");
 *
 * if (isLoading) return <p>Loading...</p>;
 * if (isError) return <p>Error loading product.</p>;
 *
 * return (
 *   <div>
 *     <h1>{product?.title}</h1>
 *     <button onClick={handleAddToCart}>Add to Cart</button>
 *   </div>
 * );
 * ```
 */

export const useProductDetails = (productId: string) => {
  const { data: product, isLoading, isError } = useSingleProduct(productId);
   const [selectedQty, setSelectedQty] = useState(1);
  const dispatch = useDispatch();


  const handleAddToCart = (quantity: number) => {
    if (product) {
      dispatch(addCart({ product, quantity }));

    }
  };

  return {
    selectedQty,
    setSelectedQty,
    product,
    isLoading,
    isError,
    handleAddToCart,
  };
};
