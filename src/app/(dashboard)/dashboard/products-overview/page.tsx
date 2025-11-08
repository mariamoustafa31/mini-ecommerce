
import { ProductChart } from "@/features/dashboard";

export const metadata = {
  title: "Product Overview | Verano E-Commerce",
  description:
    "Visualize your product performance, sales trends, and inventory insights on the Verano E-Commerce dashboard.",
};

export default function ProductsOverviewPage() {
  return <ProductChart />;
}
