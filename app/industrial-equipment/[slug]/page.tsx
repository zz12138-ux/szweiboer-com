import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, productFaqJsonLd } from "../../components/StructuredData";
import IndustrialDetail from "../IndustrialDetail";
import { getIndustrialProductFaqs, industrialProductBySlug, industrialProductSlugs } from "../product-data";

export function generateStaticParams() { return industrialProductSlugs.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = industrialProductBySlug[slug];
  if (!product) return {};
  const title = `${product.name} | Industrial Equipment OEM | Weiboer`;
  const description = `${product.summary} Confirm exact configuration and availability with Weiboer before sampling.`;
  return {
    title,
    description,
    alternates: { canonical: `/industrial-equipment/${slug}/` },
    openGraph: {
      title,
      description,
      url: `/industrial-equipment/${slug}/`,
      images: [`/assets/images/industrial-equipment/${slug}-01.webp`],
      type: "article",
    },
  };
}

export default async function IndustrialProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = industrialProductBySlug[slug];
  if (!product) notFound();
  const schemaData = productFaqJsonLd(
    {
      code: product.code,
      title: product.name,
      h1: product.name,
      description: product.summary,
      highlights: product.highlights,
      imagePath: `/assets/images/industrial-equipment/${slug}-01.webp`,
    },
    "industrial-equipment",
    slug,
    getIndustrialProductFaqs(product),
    {
      includeProduct: false,
      breadcrumbItems: [
        { name: "Home", path: "/" },
        { name: "Industrial Equipment", path: "/industrial-equipment/" },
        { name: product.code, path: `/industrial-equipment/${slug}/` },
      ],
    },
  );
  return <><IndustrialDetail product={product} /><JsonLd data={schemaData} /></>;
}
