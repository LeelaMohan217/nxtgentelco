import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { ABOUT_PAGE } from "@/constants/pages";

export const metadata: Metadata = {
  title: ABOUT_PAGE.title,
  description: ABOUT_PAGE.description,
};

export default function Page() {
  return <AboutPage />;
}
