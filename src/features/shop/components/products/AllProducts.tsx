"use client";

import Cards from "@/shared/Cards";
import PaginationDemo from "@/features/shop/shared/PaginationDemo";
import Link from "next/link";
import { useAllProducts } from "@/features/shop";
import Searchbar from "@/features/shop/shared/Searchbar";
import { useState, useMemo } from "react";

/**
 * AllProducts component displays a paginated grid of product cards with search functionality
 *
 * @component
 * @description
 * Renders a section containing product cards with search and pagination features.
 * Products can be filtered by category and searched by title. Uses the useAllProducts
 * hook for data fetching and pagination logic.
 *
 * Features:
 * - Responsive grid layout (1-4 columns based on screen size)
 * - Real-time search filtering with debounce
 * - Pagination with page navigation
 * - Category filtering
 * - Loading and error states
 * - Product count display
 * - Links to individual product pages
 *
 * State management:
 * - Uses local state for search term
 * - Memoized product filtering for performance
 * - Pagination state managed by useAllProducts hook
 *
 * @param {Object} props - Component props
 * @param {string | null} props.selectedCategory - Category filter, null means show all categories
 * @returns  A section containing searchable, paginated product grid
 */
export default function AllProducts({
  selectedCategory,
}: {
  selectedCategory: string | null;
}) {
  const {
    isLoading,
    isError,
    error,
    currentProduct,
    currentPage,
    totalPages,
    setCurrentPage,
    totalProducts,
  } = useAllProducts(selectedCategory);

  const [searchTerm, setSearchTerm] = useState("");

  // Filter products by search term 
  const filteredProducts = useMemo(() => {
    if (!currentProduct) return [];
    if (!searchTerm) return currentProduct;

    return currentProduct.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [currentProduct, searchTerm]);

  if (isLoading) return <p className="min-h-screen">Loading products...</p>;
  if (isError) return <p>Error: {error?.message}</p>;

  return (
    <section className="py-10 px-4">
      <h2 className="text-5xl font-bold mb-6 text-primary">Shop</h2>

      {/*  Searchbar */}
      <Searchbar onSearch={setSearchTerm} />

      <h5 className="py-6">
        {`Showing ${filteredProducts.length} of ${totalProducts} results`}
      </h5>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/shop/products/${product.id}`}>
              <Cards
                variant="products"
                title={product.title}
                price={product.price}
                image={product.images?.[0] || "/assets/default-image.webp"}
              />
            </Link>
          ))}
        </div>
      )}

      <PaginationDemo
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </section>
  );
}
