import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "N5 Mini PC | Intel N95, N100 or N150 | Weiboer",
  description:
    "Compare N95, N100 and N150 versions of the Weiboer N5 Mini PC. Request a 1-unit sample or a bulk quote with your storage, OS and branding requirements.",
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
