import type { Metadata } from "next";
import { JsonLd, productFaqJsonLd } from "../../components/StructuredData";
import { aioProducts, publishedAioSlugs } from "../aio-data";

export function generateStaticParams() { return publishedAioSlugs.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = aioProducts[slug];
  return { title: product.title, description: product.description, alternates: { canonical: `/all-in-one-pcs/${slug}/` }, openGraph: { title: product.title, description: product.description, url: `/all-in-one-pcs/${slug}/`, type: "website" } };
}

export default async function AioProductLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const product = aioProducts[slug];
  return <>{children}<JsonLd data={productFaqJsonLd(product, "all-in-one-pcs", slug, product.faqs, { imagePath: product.galleryUrls?.[0] ?? `/all-in-one-pcs/${slug}/gallery/01-gallery.webp`, includeProduct: false })} /></>;
}
