import { ProductList } from "@/features/dashboard";

export const metadata = {
  title: "ProductList | Verano E-Commerce",
  description:
    "View and manage all products available in your Verano E-Commerce store dashboard.",
};

export default function ProductListPage() {
  return <ProductList />;
}
