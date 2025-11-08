"use client";

import { Button } from "@/components/ui";
import Link from "next/link";
import React from "react";
import { useProductDetails, QuantitySelector } from "@/features/shop";

/**
 * ProductDetails Component
 *
 * Renders detailed information for a single product including image, title, price,
 * category, description, and actions such as quantity selection and adding to cart.
 * Fully responsive for all screen sizes.
 */
export default function ProductDetails({ productId }: { productId: string }) {
  const {
    product,
    isLoading,
    isError,
    handleAddToCart,
    selectedQty,
    setSelectedQty,
  } = useProductDetails(productId);

  if (isLoading)
    return (
      <p className="min-h-screen flex justify-center items-center text-center">
        Loading...
      </p>
    );

  if (isError)
    return (
      <p className="min-h-screen flex justify-center items-center text-center">
        Error loading product
      </p>
    );

  if (!product?.id)
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center space-y-4 px-4">
        <p className="text-xl font-semibold text-gray-600">
          No product found
        </p>
        <Link
          href="/shop/products"
          className="px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition rounded-md"
        >
          Back to Shop
        </Link>
      </div>
    );

  return (
    <section className="mt-20 py-10 px-6 md:px-12 lg:px-20">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={product.images?.[1]}
            alt={product.title}
            className="w-full max-w-md h-auto rounded-lg object-cover shadow-md"
          />
        </div>

        {/* Product Info Section */}
        <div className="flex-1 space-y-4">
          <Link href={"/shop/products"} className="text-primary text-sm uppercase">
            {product?.category?.name}
          </Link>

          <h1 className="text-2xl sm:text-3xl font-bold mt-1 mb-2">
            {product.title}
          </h1>

          <p className="text-xl sm:text-2xl font-bold">
            ${product.price}{" "}
            <span className="text-gray-500 text-sm font-serif">
              & Free Shipping
            </span>
          </p>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
            malesuada porttitor diam sit amet sodales. Phasellus dui lacus,
            rhoncus et ipsum vel, ultrices eleifend libero. Suspendisse luctus a
            ex id porta. Cras pharetra efficitur imperdiet.
            <br />
            <br />
            Nam elementum tortor vitae dolor pharetra tristique. Duis quis nulla
            lectus. Phasellus facilisis, nunc vitae dignissim varius, augue
            magna molestie ipsum, eget luctus dolor massa ut tortor.
          </p>

          {/* Quantity & Button Section */}
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-6">
            <QuantitySelector onChange={(qty) => setSelectedQty(qty)} />
            <Button
              onClick={() => handleAddToCart(selectedQty)}
              title="ADD TO CART"
              className="bg-background cursor-pointer border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-all py-6 w-full sm:w-auto"
            >
              ADD TO CART
            </Button>
          </div>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="border mt-12 rounded-lg">
        <h1 className="py-4 font-semibold border-b px-5 text-lg">
          Product Details
        </h1>
        <p className="text-gray-600 px-5 py-4 text-sm sm:text-base leading-relaxed">
          {product.description} Nam elementum tortor vitae dolor pharetra
          tristique. Duis quis nulla lectus. Phasellus facilisis, nunc vitae
          dignissim varius, augue magna molestie ipsum, eget luctus dolor massa
          ut tortor.
        </p>
      </div>
    </section>
  );
}
