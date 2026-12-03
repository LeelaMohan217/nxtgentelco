import type { Metadata } from "next";
import ProductsPage from "@/components/pages/ProductsPage";
import { PRODUCTS_PAGE } from "@/constants/pages";

export const metadata: Metadata = {
  title: PRODUCTS_PAGE.title,
  description: PRODUCTS_PAGE.description,
};

export default function Page() {
  return <ProductsPage />;
}
