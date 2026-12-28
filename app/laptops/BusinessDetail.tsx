"use client";

import { useState } from "react";
import "./fd16/product-detail.css";
import "./product-spec.css";
import type { GamingLaptop } from "./gaming-data";

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";

export default function BusinessDetail({ product, slug }: { product: GamingLaptop; slug: string }) {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const gallery = product.galleryImages || [];
  const details = product.detailImages || [];
  const inquiry = `${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like specs and an OEM quote for ${product.code}.\n\nTarget configuration: \nEstimated quantity: \nTarget market: \nNeed logo, keyboard language or packaging: `)}`;

  return <main className="detailPage">
    <header className={`detailHeader${menuOpen ? " menuOpen" : ""}`}>
      <a className="detailLogo" href="/" onClick={() => setMenuOpen(false)}><img src="/weiboer-logo.png" alt="Weiboer" /></a>
      <button className="detailMenuToggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="business-detail-navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav id="business-detail-navigation"><a href="/" onClick={() => setMenuOpen(false)}>Home</a><a href="/laptops" onClick={() => setMenuOpen(false)}>Laptops</a><a href="/#about" onClick={() => setMenuOpen(false)}>OEM / ODM</a><a href="/#factory" onClick={() => setMenuOpen(false)}>Factory</a></nav>
      <a className="detailQuote" href={inquiry} target="_blank" rel="noreferrer">Get OEM Quote</a>
    </header>

    <section className="productOverview" data-track-event={`whatsapp-${slug}`} data-product-code={product.code}>
      <div className="galleryWrap">
        <div className="mainProductImage"><img src={gallery[active]} alt={`${product.code} ${product.title} view ${active + 1}`} width="1600" height="1600" loading="eager" decoding="async" /></div>
        <div className="thumbnailRow">{gallery.map((image, index) => <button className={active === index ? "active" : ""} key={image} onClick={() => setActive(index)} aria-label={`Show image ${index + 1}`}><img src={image} alt={`${product.code} ${product.h1} thumbnail ${index + 1}`} width="260" height="260" loading="eager" /></button>)}</div>
      </div>
      <div className="productSummaryPanel">
        <p className="detailEyebrow">WEIBOER / {product.code} · {product.eyebrow}</p>
        <h1>{product.h1}</h1>
        <p className="detailLead">{product.description}</p>
        <div className="detailHighlights">{product.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}</div>
        {product.cpuOptions?.length ? <div className="configurationOptions"><p className="detailEyebrow">CPU OPTIONS · CONFIRM ON QUOTATION</p>{product.cpuOptions.map((cpu) => <dl key={cpu}><dt>{cpu}</dt><dd>Listed option; confirm availability and final configuration before sampling.</dd></dl>)}</div> : null}
        <div className="detailFacts"><div><b>MOQ</b><strong>{product.catalogMoq || "1 pc"}</strong></div><div><b>LEAD TIME</b><strong>{product.catalogLeadTime || "7-15 days"}</strong></div></div>
        <div className="detailRelatedLinks"><a href="/laptops/">Compare OEM laptops ↗</a><a href="/blog/business-laptop-picks-by-workload/">Business Laptop Picks ↗</a><a href="/blog/weiboer-laptop-oem-supplier-quote-checklist/">OEM Quote Checklist ↗</a></div>
        <a className="detailWhatsapp" href={inquiry} target="_blank" rel="noreferrer">Chat on WhatsApp <b>↗</b></a>
        <p className="customizationNote">Product logo · Boot logo · Hardware configuration · Keyboard language · Retail packaging</p>
      </div>
    </section>

    <section className="detailIntro"><p>PRODUCT DETAILS</p><h2>Configurable hardware.<br />Ready for your <span>laptop line.</span></h2></section>
    <section className="detailImages">{details.map((image, index) => <img key={image} src={image} alt={`${product.code} product detail ${index + 1}`} width="1400" height="1400" loading="lazy" decoding="async" />)}</section>

    <section className="detailSpecs"><div className="specHead"><p>TECHNICAL SPECIFICATIONS · {product.code}</p><h2>Configurations you can<br /><span>tune to your market.</span></h2></div><div className="specGrid">{product.specs.map(([label, value]) => <div key={label}><b>{label}</b><span>{value}</span></div>)}</div></section>
    <section className="detailFaq"><div className="specHead"><p>FAQ · {product.code} OEM / ODM</p><h2>Buyer questions,<br /><span>answered before sampling.</span></h2></div><div className="faqList">{product.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
    <section className="detailBottomCta"><p>LOW MOQ · OEM / ODM · FACTORY DIRECT</p><h2>Ready to source your<br /><span>laptop platform?</span></h2><a href={inquiry} target="_blank" rel="noreferrer">Ask for {product.code} specifications on WhatsApp ↗</a></section>
  </main>;
}
