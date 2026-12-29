import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dual Screen Laptop & Dual Display Notebook OEM | Weiboer",
  description: "Compare FD16, DS16, FD14 and FD10 dual screen laptop (dual display notebook / two screen laptop) OEM platforms for private-label and distributor orders.",
  alternates: { canonical: "/laptops/dual-screen/" },
  openGraph: {
    title: "Dual Screen Laptop & Dual Display Notebook OEM | Weiboer",
    description: "Compare integrated dual screen laptop and dual monitor laptops for OEM sourcing.",
    url: "/laptops/dual-screen/",
    type: "website",
  },
};

export default function DualScreenLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
