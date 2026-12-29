import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GX50 15.6\" Core i9 Business Laptop OEM | RJ45 | Weiboer",
  description:
    "GX50 15.6\" Intel Core i9-11900H / i9-12900HK business laptop OEM: up to 64GB DDR4, gigabit RJ45, fingerprint & backlit keypad. Sample from 1 pc.",
  alternates: { canonical: "/laptops/wb-lt-03/" },
  openGraph: {
    title: "15.6\" Intel Core i9 Business Laptop OEM/ODM — Weiboer",
    description:
      "Custom Intel Core i9 15.6\" laptop for global buyers. i9-11900H / i9-12900HK, RJ45, 64GB DDR4, dual SSD, factory direct.",
    url: "/laptops/wb-lt-03/",
    type: "article",
  },
};

export default function WBLT03Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
