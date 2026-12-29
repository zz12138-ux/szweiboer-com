import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, productFaqJsonLd } from "../../components/StructuredData";
import IndustrialDetail from "../IndustrialDetail";
import { getIndustrialProductFaqs, industrialProductBySlug, industrialProductSlugs } from "../product-data";

export function generateStaticParams() { return industrialProductSlugs.map((slug) => ({ slug })); }

const customTitles: Record<string, string> = {
  "kp-68": "KP-68 Android 13 Barcode PDA | CM60, 5000mAh | Weiboer",
  "kp-26": "KP-26 Android 14 Rugged PDA | 5.5\" Touch, NFC | Weiboer",
  "kp-58": "KP-58 6\" Rugged Barcode Handheld | 5000mAh | Weiboer",
  "kp-36": "KP-36 Keypad Barcode PDA | Android 14, 4800mAh | Weiboer",
  "kp-18": "KP-18 4\" Keypad Barcode Handheld | Android 13 | Weiboer",
  "ks-10": "KS-10 IP68 Rugged Phone | 6.8\" Android 14 | Weiboer",
  "ks-20": "KS-20 4G/5G Rugged Phone | 6.8\" Android 14/15 | Weiboer",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = industrialProductBySlug[slug];
  if (!product) return {};
  const title = customTitles[slug] || `${product.name} | Industrial OEM | Weiboer`;
  const rawDesc = `${product.summary} Request a 1-pc sample or OEM quote.`;
  const description = rawDesc.length > 158 ? `${product.summary.slice(0, 128).replace(/[.,;\s]+$/, "")}. Sample & OEM quote ready.` : rawDesc;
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
