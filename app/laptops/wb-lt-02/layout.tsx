import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NUC GR180 15.6\" Business Laptop Computer OEM | i5/i7 | Weiboer",
  description:
    "NUC GR180 15.6\" business laptop computer OEM for private-label & corporate fleets: Core i5-1235U / i7-13620H, up to 64GB DDR4, Wi-Fi 6 & RJ45. 1-pc sample.",
  alternates: { canonical: "/laptops/wb-lt-02/" },
  openGraph: {
    title: "NUC GR180 15.6\" Intel Business Laptop OEM/ODM — Weiboer",
    description:
      "Custom-branded NUC GR180 15.6\" Intel business laptop for global buyers. Sample MOQ 1 pc, dual M.2 storage, backlit keypad and Wi-Fi 6.",
    url: "/laptops/wb-lt-02/",
    type: "article",
  },
};

export default function WBLT02Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
