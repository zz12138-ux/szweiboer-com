import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MK800 Fanless Mini PC & Industrial Box PC OEM | Weiboer",
  description:
    "MK800 fanless mini PC & fanless desktop computer OEM: Core i3/i5/i7 mini industrial PC, dual 2.5G LAN, 6x RS232 COM embedded box PC. 1-pc sample.",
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
