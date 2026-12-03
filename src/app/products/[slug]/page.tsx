import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailPage from "@/components/pages/ProductDetailPage";
import { PRODUCT_DETAILS, PRODUCTS, productBySlug } from "@/constants/pages";

// One prerendered page per product. Unknown slugs hit notFound() below and get the 404 page.
// (`dynamicParams = false` isn't allowed here: this project runs with cacheComponents on.)
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: PRODUCT_DETAILS[p.id].slug }));
}

// The page reads its slug (URL data) to pick the product and to call notFound() for unknown ones.
// `instant = false` lets this route wait for that instead of streaming a <Suspense> placeholder:
// a placeholder would start the response before notFound() runs, turning a real 404 into a 200.
// The six product pages are still prerendered by generateStaticParams above.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = productBySlug((await params).slug);
  return product ? { title: product.title, description: product.description } : {};
}

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const product = productBySlug((await params).slug);
  if (!product) notFound();
  return <ProductDetailPage id={product.id} />;
}
