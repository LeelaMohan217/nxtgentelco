import type { Metadata } from "next";
import PricingPage from "@/components/pages/PricingPage";
import { PRICING_PAGE } from "@/constants/pages";

export const metadata: Metadata = {
  title: PRICING_PAGE.title,
  description: PRICING_PAGE.description,
};

export default function Page() {
  return <PricingPage />;
}
