"use client";

import { Cards, useProducts } from "@/shared";
import Link from "next/link";

export default function BestProducts() {
  const { data, isLoading, isError, error } = useProducts();
  console.log(data);
  if (isLoading) return <p>Loading products...</p>;
  if (isError) return <p>Error: {error?.message}</p>;

  return (
    <section className=" bestproduct-section py-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Best Products</h2>
      <div className="flex items-center justify-center ">
        <div className="border-2 border-primary w-32 mb-10 "></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6 mx-auto container">
        {data?.slice(0, 6).map((product) => (
          <Link key={product.id} href={`/shop/products/${product.id}`}>
            <Cards
              variant="products"
              title={product.title}
              price={product.price}
              image={product.images?.[1]}
            />
          </Link>
        ))}
      </div>
      <div className="flex justify-center items-center py-5">
        <Link
          href="/shop/products"
          title="Shop"
          className="uppercase rounded-none text-md text-white  bg-primary font-semibold font-mono  p-4"
        >
          explore all products
        </Link>
      </div>
    </section>
  );
}
