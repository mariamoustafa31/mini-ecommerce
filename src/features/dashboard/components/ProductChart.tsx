/**
 * @file ProductChart.tsx
 * @description
 * A React client-side component that displays a pie chart visualization of product data
 * (e.g., active vs. deleted products) within the dashboard.
 * 
 * This chart uses the `recharts` library for data visualization and several custom UI components
 * (`Card`, `ChartContainer`, `ChartTooltip`, etc.) for layout and styling consistency.
 *
 * @component
 * @example
 * ```tsx
 * import ProductChart from "@/features/dashboard/components/ProductChart";
 * 
 * export default function DashboardPage() {
 *   return (
 *     <div>
 *       <ProductChart />
 *     </div>
 *   );
 * }
 * ```
 *
 * @returns {JSX.Element} A section containing a styled card with a PieChart that displays product data.
 *
 * @remarks
 * - Uses a custom hook `useProductData()` to fetch product statistics (active vs. deleted).
 * - The chart configuration defines labels and colors for the product categories.
 * - Built with responsive Tailwind utility classes for consistent spacing and layout.
 * - Tooltip and labels are handled by the `ChartTooltip` and `ChartTooltipContent` components.
 *
 * @dependencies
 * - `recharts` → For rendering the PieChart.
 * - `@/components/ui` → Custom UI components (Card, ChartContainer, Tooltip, etc.).
 * - `@/features/dashboard` → Contains the `useProductData` hook.
 */
"use client";

import { Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui";
import { useProductData } from "@/features/dashboard";

export default function ProductChart() {
  const chartData = useProductData();

  const chartConfig = {
    value: { label: "Products" },
    allProducts: { label: "All Products", color: "#FFA500" },
    deletedProducts: { label: "Deleted Products", color: "#FF0000" },
  } satisfies ChartConfig;

  return (
    <section className="min-h-screen container mx-auto px-6 py-12">
      <Card className="flex flex-col">
        <CardHeader className="items-center pb-0">
          <CardTitle>Products Overview</CardTitle>
          <CardDescription>Active vs Deleted Products</CardDescription>
        </CardHeader>

        <CardContent className="flex-1 pb-0">
          <ChartContainer
            config={chartConfig}
            className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square max-h-[250px] pb-0"
          >
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                label
                outerRadius={100}
              />
            </PieChart>
          </ChartContainer>
        </CardContent>

        <CardFooter className="flex-col gap-2 text-sm">
          <div className="text-muted-foreground leading-none">
            Showing product overview from your local data
          </div>
        </CardFooter>
      </Card>
    </section>
  );
}
