import { ReactNode } from "react";

export type CardsProps = {
  variant?: "service" | "products";
  title?: string;
  price?: number ;
  description?: string;
  image?: string;
  icon?: string | ReactNode;
  children?: ReactNode;
};