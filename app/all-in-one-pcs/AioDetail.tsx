"use client";

import { useState } from "react";
import "../laptops/fd16/product-detail.css";
import "../laptops/product-spec.css";
import type { AioProduct } from "./aio-data";
import { aioDetailImages } from "./aio-detail-images";

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";

export default function AioDetail({ product, slug }: { product: AioProduct; slug: string }) {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const gallery = product.galleryUrls ?? Array.from({ length: product.galleryCount }, (_, index) => `/all-in-one-pcs/${slug}/gallery/${String(index + 1).padStart(2, "0")}-gallery.webp`);
  const details = aioDetailImages(slug);
  const inquiry = `${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like specs and an OEM quote for ${product.code}.\n\nTarget configuration:\nEstimated quantity:\nTarget market:\nNeed logo, packaging or graphic customization:`)}`;

  return <main className="detailPage">
    <header className={`detailHeader${menuOpen ? " menuOpen" : ""}`}>
      <a className="detailLogo" href="/" onClick={() => setMenuOpen(false)}><img src="/weiboer-logo.png" alt="Weiboer" /></a>
      <button className="detailMenuToggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="aio-detail-navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav id="aio-detail-navigation"><a href="/" onClick={() => setMenuOpen(false)}>Home</a><a href="/all-in-one-pcs/" onClick={() => setMenuOpen(false)}>All-in-One PCs</a><a href="/#about" onClick={() => setMenuOpen(false)}>OEM / ODM</a><a href="/#factory" onClick={() => setMenuOpen(false)}>Factory</a></nav>
      <a className="detailQuote" href={inquiry} target="_blank" rel="noreferrer">Get OEM Quote</a>
    </header>

    <section className="productOverview" data-track-event={`whatsapp-${slug}`} data-product-code={product.code}>
      <div className="galleryWrap">
        <div className="mainProductImage"><img src={gallery[active]} alt={`${product.code} ${product.title} view ${active + 1}`} width="1600" height="1600" loading="eager" decoding="async" /></div>
        <div className="thumbnailRow">{gallery.map((image, index) => <button className={active === index ? "active" : ""} key={image} onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`}><img src={image} alt={`${product.code} ${product.title} thumbnail ${index + 1}`} width="260" height="260" loading="eager" /></button>)}</div>
      </div>
      <div className="productSummaryPanel">
        <p className="detailEyebrow">WEIBOER / {product.code} · {product.eyebrow}</p>
        <h1>{product.h1}</h1>
        <p className="detailLead">{product.description}</p>
        <div className="detailHighlights">{product.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}</div>
        <div className="detailFacts"><div><b>MOQ</b><strong>{product.moq}</strong></div><div><b>LEAD TIME</b><strong>Confirm on quote</strong></div></div>
        <div className="detailRelatedLinks"><a href="/all-in-one-pcs/">Compare all-in-one PCs ↗</a><a href="/blog/all-in-one-pc-oem-buyer-guide/">All-in-One PC OEM Guide ↗</a><a href="/blog/24-27-inch-all-in-one-picks-d4-d3-d1/">24" & 27" AIO Picks ↗</a></div>
        <a className="detailWhatsapp" href={inquiry} target="_blank" rel="noreferrer">Chat on WhatsApp <b>↗</b></a>
        <p className="customizationNote">Product logo · Boot logo · CPU / memory / storage · Retail packaging</p>
      </div>
    </section>

    <section className="detailIntro"><p>PRODUCT DETAILS</p><h2>Configurable hardware.<br />Ready for your <span>desktop line.</span></h2></section>
    {details.length ? <section className="detailImages">{details.map((image, index) => <img key={image} src={image} alt={`${product.code} product detail ${index + 1}`} loading="lazy" decoding="async" />)}</section> : null}
    <section className="detailSpecs"><div className="specHead"><p>TECHNICAL SPECIFICATIONS · {product.code}</p><h2>Configurations you can<br /><span>tune to your market.</span></h2></div><div className="specGrid">{product.specs.map(([label, value]) => <div key={label}><b>{label}</b><span>{value}</span></div>)}</div></section>
    <section className="detailFaq"><div className="specHead"><p>FAQ · {product.code} OEM / ODM</p><h2>Buyer questions,<br /><span>answered before sampling.</span></h2></div><div className="faqList">{product.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section className="detailBottomCta"><p>LOW MOQ · OEM / ODM · FACTORY DIRECT</p><h2>Ready to source your<br /><span>AIO platform?</span></h2><a href={inquiry} target="_blank" rel="noreferrer">Ask for {product.code} specifications on WhatsApp ↗</a></section>
  </main>;
}
