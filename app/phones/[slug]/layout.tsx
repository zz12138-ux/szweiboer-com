import type { Metadata } from "next";
import { JsonLd, productFaqJsonLd } from "../../components/StructuredData";
import { phoneProducts, publishedPhoneSlugs } from "../phone-data";

export function generateStaticParams() { return publishedPhoneSlugs.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = phoneProducts[slug];
  return { title: product.title, description: product.description, alternates: { canonical: `/phones/${slug}/` }, openGraph: { title: product.h1, description: product.description, url: `/phones/${slug}/`, type: "article" } };
}

export default async function PhoneSlugLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const product = phoneProducts[slug];
  return <>{children}<JsonLd data={productFaqJsonLd(product, "phones", slug, product.faqs, { imagePath: `/phones/${slug}/gallery/01-gallery.webp`, includeProduct: false })} /></>;
}
