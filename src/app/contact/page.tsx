import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { CONTACT_PAGE } from "@/constants/pages";

export const metadata: Metadata = {
  title: CONTACT_PAGE.title,
  description: CONTACT_PAGE.description,
};

export default function Page() {
  return <ContactPage />;
}
