"use client";
import { useProducts } from "@/shared";
import { useState, useMemo } from "react";


/**
 * @hook useAllProducts
 * @description
 * Custom hook to handle product fetching, category filtering, and pagination logic
 * for the products listing page.
 *
 * @param {string | null} selectedCategory - Currently selected category used to filter products. 
 * If `null`, all products will be shown.
 *
 * @returns {
 *  {
 *    isLoading
 *    isError
 *    error
 *    currentProduct
 *    currentPage
 *    totalPages
 *    setCurrentPage
 *    totalProducts
 *    startIndex
 *    endIndex
 *  }
 * }
 *
 * @example
 * ```tsx
 * const {
 *   currentProduct,
 *   currentPage,
 *   totalPages,
 *   setCurrentPage
 * } = useAllProducts(selectedCategory);
 * ```
 */


export const useAllProducts = (selectedCategory: string | null) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, isError, error } = useProducts();

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    return selectedCategory
      ? data.filter((product) => product.category.name === selectedCategory)
      : data;
  }, [data, selectedCategory]);

  const productsPerPage = 12;
  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProduct = filteredProducts.slice(startIndex, endIndex);

  return {
    isLoading,
    isError,
    error,
    currentProduct,
    currentPage,
    totalPages,
    setCurrentPage,
    totalProducts,
    startIndex,
    endIndex
  };
};
