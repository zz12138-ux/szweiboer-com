"use client";

import { useState } from "react";
import "../laptops/laptops.css";
import "../laptops/nav.css";
import "../product-nav.css";
import "../laptops/product-grid.css";
import "../laptops/product-typography.css";
import "../laptops/logo.css";
import "../laptops/mobile.css";
import "../category-seo.css";
import CategorySeoContent from "../CategorySeoContent";
import "./industrial-equipment.css";
import { industrialProducts } from "./product-data";

import { transferredLaptops, transferredRuggedSlugs } from "../laptops/transferred-catalog";

const handheldOrder = ["kp-68", "kp-26", "kp-58", "ks-10", "ks-20", "kp-36", "kp-18"];
const orderedIndustrialProducts = [...industrialProducts].sort((a, b) => {
  const ai = handheldOrder.indexOf(a.slug);
  const bi = handheldOrder.indexOf(b.slug);
  return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
});

const inquiry = "https://api.whatsapp.com/send/?phone=8613556351212&text=" + encodeURIComponent("Hello Weiboer, I would like to discuss an industrial device project. Please confirm available models, specifications, minimum order quantity and lead time.");

export default function IndustrialEquipmentPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="laptopsPage industrialPage">
    <header className={`laptopHeader${menuOpen ? " menuOpen" : ""}`}>
      <a href="/" className="laptopBrand" aria-label="Weiboer home" onClick={() => setMenuOpen(false)}><img src="/weiboer-logo.png" alt="Weiboer" /></a>
      <button className="laptopMenuToggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="industrial-navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav id="industrial-navigation" className="laptopNav" aria-label="Main navigation">
        <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
        <div className="productMenu"><button className="productMenuTrigger" type="button">Products</button><div className="productMenuList"><a href="/laptops/">Laptops</a><a href="/phones/">Phones</a><a href="/all-in-one-pcs/">All-in-One PCs</a><a href="/industrial-equipment/" onClick={() => setMenuOpen(false)} aria-current="page">Industrial equipment</a><a href="/gaming-laptops/">Gaming Laptops</a><a href="/mini-pcs/">Mini PCs</a><a href="/tablets/">Android Tablets</a><a href="/projectors/">Projectors</a><a href="/portable-monitors/">Portable Monitors</a><a href="/blog/">Buyer Guides</a></div></div>
        <a href="/#about" onClick={() => setMenuOpen(false)}>OEM / ODM</a>
        <a href="/#factory" onClick={() => setMenuOpen(false)}>Factory</a>
        <a className="laptopMobileQuote" href={inquiry} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Ask on WhatsApp ↗</a>
      </nav>
      <a href="/" className="backHome">← Back to home</a>
    </header>
    <section className="laptopHero">
      <p>INDUSTRIAL EQUIPMENT / B2B PRODUCT CATALOG</p>
      <h1>Industrial equipment.<br /><em>Ready for your brief.</em></h1>
      <span>Browse our rugged handheld and laptop models for industrial deployments.</span>
    </section>
    <section className="customBar"><b>RUGGED HANDHELDS</b><b>CONFIGURATION CHECK</b><b>BRANDING OPTIONS</b><b>PROJECT INQUIRIES</b></section>
    <section className="laptopCatalog industrialProducts" id="industrial-products" aria-labelledby="industrial-products-title">
      <div className="catalogHeading"><p>RUGGED HANDHELD COLLECTION</p><h2 id="industrial-products-title">Explore the models.<br/><span>Seven distinct models.</span></h2><span className="catalogIntro">Seven rugged handheld and industrial smartphone platforms for barcode scanning, field service and custom B2B deployment.</span></div>
      <div className="laptopProductGrid">{orderedIndustrialProducts.map((product, index) => {
        const cardInquiry = `https://api.whatsapp.com/send/?phone=8613556351212&text=${encodeURIComponent(`Hello Weiboer, I would like a quotation for ${product.code}.`)}`;
        return <article className="modelCard modelCardClickable" key={product.slug}>
          <a className="modelImage" href={`/industrial-equipment/${product.slug}/`} aria-label={`View ${product.code} details`}>
            <img src={`/assets/images/industrial-equipment/${product.slug}-01.webp`} alt={`${product.code} ${product.name}`} loading="lazy" decoding="async" />
            <span>{String(index + 1).padStart(2, "0")}</span>
          </a>
          <div className="modelInfo">
            <p className="modelCode">{product.code} · {product.segment}</p>
            <h2>{product.name}</h2>
            <p className="productSummary">{product.summary}</p>
            <a className="viewDetails" href={`/industrial-equipment/${product.slug}/`}>View product details ↗</a>
            <div className="productFacts"><span><b>MOQ</b>Confirm</span><span><b>MODEL</b>{product.code}</span></div>
            <a className="modelWhatsApp" href={cardInquiry} target="_blank" rel="noreferrer">Quote This Product on WhatsApp <b>↗</b></a>
          </div>
        </article>;
      })}</div>
    </section>
    <section className="laptopCatalog industrialProducts" aria-labelledby="rugged-laptops-title">
      <div className="catalogHeading"><p>INDUSTRIAL LAPTOPS</p><h2 id="rugged-laptops-title">Rugged laptops</h2></div>
      <div className="laptopProductGrid">
        {transferredRuggedSlugs.map(slug => {
          const product = transferredLaptops[slug];
          const detail = `/laptops/${slug}/`;
          return <article className="modelCard" key={slug}>
            <a className="modelImage" href={detail}><img src={product.galleryImages![0]} alt={product.h1} loading="lazy" decoding="async" /></a>
            <div className="modelInfo">
              <p className="modelCode">{product.code} · INDUSTRIAL LAPTOP</p>
              <h2>{product.h1}</h2>
              <p className="productSummary">{product.highlights.join(" · ")}</p>
              <a className="viewDetails" href={detail}>View product details ↗</a>
            </div>
          </article>;
        })}
      </div>
    </section>
    <CategorySeoContent
      category="industrial"
      items={[
        ...orderedIndustrialProducts.map((product) => ({ code: product.code, name: product.name, path: `/industrial-equipment/${product.slug}/` })),
        ...transferredRuggedSlugs.map((slug) => ({ code: transferredLaptops[slug].code, name: transferredLaptops[slug].h1, path: `/laptops/${slug}/` })),
      ]}
    />
    <section className="catalogCta" data-track-scope="industrial-catalog"><p>CAN&apos;T FIND THE EXACT CONFIGURATION?</p><h2>Tell us your target.<br/><span>We will match the platform.</span></h2><a href={inquiry} target="_blank" rel="noreferrer">Chat on WhatsApp <b>↗</b></a></section>
  </main>;
}
