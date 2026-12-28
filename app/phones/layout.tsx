import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Android & Rugged Phone OEM Manufacturer | 4G & IP68 | Weiboer",
  description: "Compare Weiboer 4G Android and IP68 rugged mobile phone OEM/ODM platforms (Camon50 Pro, A56, X27, X16) with custom branding, LTE bands and sampling.",
  keywords: ["phone OEM", "smartphone ODM", "rugged phone OEM", "mobile phone supplier", "private label Android phone"],
  alternates: { canonical: "/phones/" },
  openGraph: { title: "Android & Rugged Phone OEM Manufacturer | 4G & IP68 | Weiboer", description: "Compare Weiboer 4G Android and IP68 rugged mobile phone OEM/ODM platforms for private-label and distributor programs.", url: "/phones/", type: "website" },
};

export default function PhonesLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
