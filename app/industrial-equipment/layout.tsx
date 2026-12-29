import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rugged Barcode Scanner, Handheld PDA & Rugged Laptop OEM | Weiboer",
  description: "OEM rugged barcode scanner, portable barcode scanner PDA (KP-68, KP-26, KP-36), 5G rugged smartphone (KS-20) and industrial laptops. Sample from 1 pc.",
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
