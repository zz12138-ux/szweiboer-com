import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MK800 Fanless Computer & Industrial Mini PC Fanless | Weiboer",
  description:
    "MK800 fanless desktop computer & fanless micro PC OEM: Core i3/i5/i7, dual 2.5G LAN, 6x RS232 COM small embedded computer. Sample from 1 pc.",
  alternates: { canonical: "/mini-pcs/wb-mc-05/" },
  openGraph: {
    title: "MK800 Fanless Industrial Mini PC OEM/ODM — Weiboer",
    description:
      "Fanless aluminum box PC with dual 2.5G LAN and 6 RS232 serial ports for POS, kiosk and industrial control projects.",
    url: "/mini-pcs/wb-mc-05/",
    type: "article",
  },
};

export default function WBMC05Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
