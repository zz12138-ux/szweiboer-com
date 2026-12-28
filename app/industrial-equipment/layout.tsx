import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rugged Handheld PDA & Industrial Laptop OEM | Weiboer",
  description: "Compare Weiboer rugged Android barcode PDAs (KP-68, KP-26, KP-58, KP-36), IP68 field phones (KS-10, KS-20) and industrial laptops for OEM sampling.",
  alternates: { canonical: "/industrial-equipment/" },
  openGraph: {
    title: "Industrial Equipment | Rugged Handhelds, Tablets & Laptops | Weiboer",
    description: "Explore rugged handhelds KS-20, KS-10, KP-68, KP-58, KP-26, KP-36 and KP-18. Ask Weiboer to confirm configuration before sampling. Industrial tablets and laptops are also in scope.",
    url: "/industrial-equipment/",
    type: "website",
  },
};

export default function IndustrialEquipmentLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
