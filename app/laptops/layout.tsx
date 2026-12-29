import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OEM Laptop Manufacturer | Private Label Laptops | Weiboer",
  description: "Shenzhen OEM laptop manufacturer for private label laptops, business laptop computers & enterprise laptops: Core i9, dual-screen & Yoga. Sample from 1 pc.",
  keywords: ["OEM laptop manufacturer", "private label laptops", "business laptop computers", "enterprise laptops", "dual screen laptop", "Weiboer"],
  alternates: { canonical: "/laptops/" },
  openGraph: { title: "OEM Laptop Manufacturer | Private Label Laptops | Weiboer", description: "Private label laptops and business laptop computers for OEM/ODM sourcing.", url: "/laptops/", type: "website" },
};

export default function LaptopsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
