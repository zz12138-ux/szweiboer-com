import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mini PC Supplier | Mini PC OEM & Mini PC Wholesale | Weiboer",
  description:
    "Direct mini PC supplier for mini PC OEM & mini PC wholesale: AMD Ryzen DDR5, Intel N150, RTX 5070 and fanless computer industrial box PCs. 1-pc sample.",
  alternates: { canonical: "/mini-pcs/" },
  openGraph: {
    title: "Mini PC OEM & ODM Supplier | Intel N-Series & AMD Ryzen | Weiboer",
    description: "Office and digital signage mini PC platforms for B2B buyers, with Intel N-series and AMD Ryzen configurations.",
    url: "/mini-pcs/",
    type: "website",
  },
};

export default function MiniPcsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
