"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import DualOemInquiryForm from "../dual-screen-laptop-oem/DualOemInquiryForm";
import "./catalog-quote.css";

const categories: Record<string, string> = {
  laptops: "Laptops", "gaming-laptops": "Gaming laptops", "mini-pcs": "Mini PCs",
  tablets: "Android tablets", phones: "Phones", projectors: "Projectors",
  "portable-monitors": "Portable monitors", "industrial-equipment": "Industrial equipment",
  "all-in-one-pcs": "All-in-one PCs", "wholesale-laptops": "Wholesale laptops",
};
const names: Record<string, string> = {
  "wb-lt-02": "NUC GR180", "wb-lt-03": "GX50", "wb-lt-09": "FD16", "wb-lt-10": "DS16",
  "wb-mc-01": "EXR1", "wb-mc-02": "N5", "wb-mc-03": "N1",
};

export default function CatalogQuote({ guide }: { guide?: { category: string; action: string } }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const parts = path.split("/").filter(Boolean);
  const category = guide?.category ?? (parts[1] === "dual-screen" ? "Dual-screen laptops" : categories[parts[0]]);
  if (!category) return null;
  const slug = !guide && parts.length > 1 && parts.at(-1) !== "dual-screen" ? parts.at(-1)! : "";
  const model = names[slug] ? names[slug] + " (" + slug.toUpperCase() + ")" : slug.toUpperCase();
  const product = model ? category + " · " + model : category;
  const text = "Hello Weiboer, please quote " + product + ". Please include sample terms, bulk MOQ and lead time.";
  return <div className={guide ? "wbContact wbGuideQuote" : "wbContact"} key={path}>
    {guide ? <button className="wbAsk" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{guide.action} ↗</button> : <aside aria-label="Product inquiries">
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Request a Quote</button>
      <a data-product-code={slug || undefined} href={"https://wa.me/8613556351212?text=" + encodeURIComponent(text)} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
    </aside>}
    <dialog ref={dialog} aria-labelledby="wbTitle">
      <button className="wbClose" aria-label="Close" type="button" onClick={() => dialog.current?.close()}>×</button>
      <h2 id="wbTitle">Request a quote</h2>
      <p>{product}</p>
      <DualOemInquiryForm item={product} />
    </dialog>
  </div>;
}
