"use client";

import { useCategories } from "@/features/shop";

/**
 * CategorySection component displays a list of product categories with selection functionality
 *
 * @component
 * @description
 * Renders a sidebar section containing a list of product categories with interactive selection.
 * Uses the useCategories hook to fetch category data and manages category selection state.
 *
 * Features:
 * - Interactive category selection
 * - Loading and error states
 * - Visual feedback for selected category
 * - "All" option to reset category filter
 *
 * @param {Object} props - Component props
 * @param {string | null} props.selectedCategory - Currently selected category name or null for "All"
 * @param {Function} props.setSelectedCategory - Callback function to update selected category
 * @returns {JSX.Element} A section containing category list with selection functionality
 */
export default function CategorySection({
  selectedCategory,
  setSelectedCategory,
}: {
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
}) {
  const { uniqueCategories, isLoading, isError, error } = useCategories();

  if (isLoading)
    return (
      <div className="py-10 text-center text-muted-foreground">
        Loading products...
      </div>
    );

  if (isError)
    return (
      <div className="py-10 text-center text-red-500">
        Error: {error?.message}
      </div>
    );

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Categories</h2>
      <ul className="space-y-2">
        <li
          onClick={() => setSelectedCategory(null)}
          className={`cursor-pointer px-2 py-1 rounded-md transition ${
            selectedCategory === null
              ? "text-primary font-semibold bg-primary/10"
              : "text-muted-foreground hover:text-primary hover:bg-primary/5"
          }`}
        >
          All
        </li>

        {uniqueCategories?.map((category) => (
          <li
            onClick={() => setSelectedCategory(category.name)}
            key={category.id}
            className={`cursor-pointer px-2 py-1 rounded-md transition ${
              selectedCategory === category.name
                ? "text-primary font-semibold bg-primary/10"
                : "text-muted-foreground hover:text-primary hover:bg-primary/5"
            }`}
          >
            {category.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
