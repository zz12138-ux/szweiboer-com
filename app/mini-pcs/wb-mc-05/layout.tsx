import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MK800 Fanless Industrial Mini PC OEM | i7-8550U, Dual 2.5G LAN, 6x RS232 | Weiboer",
  description:
    "Shenzhen OEM/ODM fanless industrial mini PC (MK800) with Intel Core i3/i5/i7-8550U/i7-1165G7, dual 2.5G LAN, 6 RS232 COM ports, mSATA + 2.5-inch SATA, PXE and WOL.",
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
