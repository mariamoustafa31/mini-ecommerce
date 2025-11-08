"use client";

import { useProducts } from "@/shared";


/**
 * useCategories - Custom hook to extract unique product categories.
 *
 * @remarks
 * This hook fetches product data using `useProducts()` and processes it to return
 * a list of unique categories. It ensures that categories are not duplicated by using
 * a `Map` keyed by the category name.
 *
 * @returns An object containing:
 * - `uniqueCategories`: Array of unique category objects extracted from products.
 * - `isLoading`: Boolean indicating if the products are still being fetched.
 * - `isError`: Boolean indicating if there was an error while fetching products.
 * - `error`: Error object containing details if an error occurred.
 *
 * @example
 * ```tsx
 * const { uniqueCategories, isLoading, isError } = useCategories();
 *
 * if (isLoading) return <p>Loading...</p>;
 *
 * return (
 *   <ul>
 *     {uniqueCategories?.map(category => (
 *       <li key={category.id}>{category.name}</li>
 *     ))}
 *   </ul>
 * );
 * ```
 */
export const useCategories = () => {
  const { data, isLoading, isError, error } = useProducts();

  const uniqueCategories =
    data &&
    Array.from(
      new Map(
        data?.map((product) => [product.category.name, product.category]) || []
      ).values()
    );

  return { uniqueCategories, isLoading, isError, error };
};
