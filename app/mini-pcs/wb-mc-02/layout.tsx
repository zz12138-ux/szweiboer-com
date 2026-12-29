import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "N5 Intel N95 / N100 / N150 Mini PC OEM | LPDDR5 | Weiboer",
  description:
    "N5 Intel N95, N100 & N150 mini PC OEM platform: LPDDR5 memory, WiFi 6, dual LAN and triple-display output. Sample from 1 pc; custom logo & OS image.",
  alternates: { canonical: "/mini-pcs/wb-mc-02/" },
  openGraph: {
    title: "Intel N95 / N100 / N150 Mini PC OEM & ODM — Weiboer",
    description: "Compact Intel mini PC for office, signage and remote workstations. Custom branding and factory-direct supply.",
    url: "/mini-pcs/wb-mc-02/",
    type: "article",
  },
};

export default function WBMC02Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
