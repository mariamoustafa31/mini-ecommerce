import ProductDetails from "@/features/shop/components/products/ProductDetails";
import type { Metadata } from "next";

interface ProductPageProps {
  params: { productId: string };
}

export const metadata: Metadata = {
  title: "Product Details | Verano E-Commerce",
  description:
    "Explore detailed information about our products. View images, prices, descriptions, and easily add items to your cart.",
};


export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = params;

  return (
    <div>
      <ProductDetails productId={productId} />
    </div>
  );
}
