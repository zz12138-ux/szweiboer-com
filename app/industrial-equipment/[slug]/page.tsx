import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, productFaqJsonLd } from "../../components/StructuredData";
import IndustrialDetail from "../IndustrialDetail";
import { getIndustrialProductFaqs, industrialProductBySlug, industrialProductSlugs } from "../product-data";

export function generateStaticParams() { return industrialProductSlugs.map((slug) => ({ slug })); }

const customTitles: Record<string, string> = {
  "kp-68": "KP-68 Rugged Barcode Scanner PDA | Android 13, CM60 | Weiboer",
  "kp-26": "KP-26 Portable Barcode Scanner PDA | 5.5\" Android 14 | Weiboer",
  "kp-58": "KP-58 Ruggedized Barcode Scanner | 6\" Dock PDA | Weiboer",
  "kp-36": "KP-36 Keypad Rugged Barcode Reader | Android 14 | Weiboer",
  "kp-18": "KP-18 4\" Warehouse Barcode Terminal | Android 13 | Weiboer",
  "ks-10": "KS-10 IP68 Ruggedized Mobile Phone | 6.8\" 64MP | Weiboer",
  "ks-20": "KS-20 5G Rugged Smartphone & 4G Field Phone OEM | Weiboer",
};

const customDescriptions: Record<string, string> = {
  "kp-68": "KP-68 rugged barcode scanner Android 13 PDA OEM: Newland CM60 2D scan engine, 6.5\" touch, NFC & 5000mAh battery for warehouse fleets. 1-pc sample.",
  "kp-26": "KP-26 portable barcode scanner Android 14 handheld OEM: 5.5\" touch, dedicated side scan buttons, NFC & IP67-class field durability. Sample from 1 pc.",
  "kp-58": "KP-58 ruggedized barcode scanner handheld with desktop charging dock: 6\" display, physical scan keys, NFC & 5000mAh battery for retail & logistics.",
  "kp-36": "KP-36 physical-keypad rugged barcode reader OEM: 4.0\" touch + numeric keypad, Android 14, removable 4800mAh battery for cold-chain & warehouse picking.",
  "kp-18": "KP-18 compact 4-inch keypad warehouse barcode terminal OEM: 1D/2D scanner, NFC, fingerprint & Android 12/13 options for courier and retail inventory.",
  "ks-10": "KS-10 IP68 ruggedized mobile phone OEM: 6.8\" display, 64MP rear camera, dual-SIM 4G/5G options & drop-resistant industrial housing. Sample from 1 pc.",
  "ks-20": "KS-20 5G rugged smartphone & 4G industrial phone OEM: 6.8\" display, Android 14/15 options, 5600mAh+ battery & NFC for field service teams.",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = industrialProductBySlug[slug];
  if (!product) return {};
  const title = customTitles[slug] || `${product.name} | Industrial OEM | Weiboer`;
  const rawDesc = `${product.summary} Request a 1-pc sample or OEM quote.`;
  const description = customDescriptions[slug] || (rawDesc.length > 158 ? `${product.summary.slice(0, 128).replace(/[.,;\s]+$/, "")}. Sample & OEM quote ready.` : rawDesc);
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
