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
import { transferredGamingSlugs, transferredLaptops } from "../laptops/transferred-catalog";

const whatsapp="https://api.whatsapp.com/send/?phone=8613556351212&text=";
const gamingRankOrder = [
  "Colorful G16 Pro",
  "BYD16",
  "Colorful X16",
  "AH16",
  "Colorful X18 MAX",
  "JZ58",
  "NH60",
  "Colorful P16 Pro",
  "NH62",
  "NH63",
  "Colorful X16 Pro",
];
const rawModels: Array<[string, string, string, string, string]> = [
["Colorful P16 Pro","P16 Pro Multi-Configuration Gaming Laptop","i7-13650HX + RTX 5050 · i9-13900HX + RTX 5070 / RTX 5070 Ti","/laptops/p16-pro/","p16-pro"],
["Colorful G16 Pro","G16 Pro RTX Gaming Laptop","Core i9 · RTX 5070 Ti / RTX 5090 · 2.5K 300Hz","/laptops/wb-lt-06/","wb-lt-06"],
["JZ58","JZ58 RTX 3060 Gaming Laptop","Core i9-11900H · RTX 3060 6GB · 2K IPS","/laptops/jz58/","jz58"],
["BYD16","BYD16 RTX 5060 Gaming Laptop","Core i7-13620H · RTX 5060 8GB · 2K 165Hz","/laptops/wb-lt-08/","wb-lt-08"],
["Colorful X16","X16 RTX 5070 Gaming Laptop","Core i9-13900HK · RTX 5070 8GB · 2.5K 180Hz","/laptops/wb-lt-07/","wb-lt-07"],
["AH16","AH16 RTX 4060 Gaming Laptop","Core i9-13900H · RTX 4060 8GB · 16-inch Direct GPU","/laptops/ah16/","ah16"],
["Colorful X18 MAX","X18 MAX RTX 5090 Gaming Laptop","Core Ultra 9 275HX · RTX 5090 24GB · 18-inch 4K 240Hz","/laptops/wb-lt-05/","wb-lt-05"],
["NH60","NH60 RTX 4050 Gaming Laptop","Core i7-12650H · RTX 4050 6GB · 17.3-inch 144Hz","/laptops/nh60/","nh60"],
...transferredGamingSlugs.map((slug): [string, string, string, string, string] => {
  const product = transferredLaptops[slug];
  return [product.code, product.h1, product.highlights.join(" · "), `/laptops/${slug}/`, slug];
})
];
const models = [...rawModels].sort((a, b) => {
  const ai = gamingRankOrder.indexOf(a[0]);
  const bi = gamingRankOrder.indexOf(b[0]);
  return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
});
export default function GamingLaptopsPage(){const [menuOpen,setMenuOpen]=useState(false);return <main className="laptopsPage"><header className={`laptopHeader${menuOpen?" menuOpen":""}`}><a href="/" className="laptopBrand"><img src="/weiboer-logo.png" alt="Weiboer"/></a><button className="laptopMenuToggle" type="button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><span/><span/></button><nav className="laptopNav"><a href="/">Home</a><div className="productMenu"><button className="productMenuTrigger" type="button">Products</button><div className="productMenuList"><a href="/laptops/">Laptops</a><a href="/gaming-laptops/">Gaming Laptops</a><a href="/mini-pcs/">Mini PCs</a><a href="/tablets/">Android Tablets</a><a href="/industrial-equipment/">Industrial equipment</a><a href="/portable-monitors/">Portable Monitors</a><a href="/phones/">Phones</a><a href="/projectors/">Projectors</a><a href="/all-in-one-pcs/">All-in-One PCs</a><a href="/blog/">Buyer Guides</a></div></div><a href="/#about">OEM / ODM</a><a href="/#factory">Factory</a><a className="laptopMobileQuote" href={`${whatsapp}${encodeURIComponent("Hello Weiboer, I would like a gaming laptop quotation.")}`} target="_blank" rel="noreferrer">Ask on WhatsApp ↗</a></nav><a href="/" className="backHome">← Back to home</a></header><section className="laptopHero"><p>GAMING LAPTOP OEM / B2B PRODUCT CATALOG</p><h1>OEM Gaming Laptops<br/><em>For Your Brand</em></h1><span>Confirm GPU power, display, cooling, sample configuration and private-label packaging before you move to bulk production.</span></section><section className="customBar"><b>SAMPLE FROM 1 PC</b><b>RTX 5060 TO 5090</b><b>HIGH-REFRESH DISPLAYS</b><b>OEM BRANDING & PACKAGING</b></section><section className="laptopCatalog"><div className="catalogHeading"><p>AVAILABLE GAMING PLATFORMS</p><h2>Choose your next<br/><span>gaming laptop platform.</span></h2><span className="catalogIntro">Compare RTX 5060, RTX 5070 Ti and RTX 5090 platforms, then request a sample configuration, branding options and OEM quote.</span></div><div className="laptopProductGrid">{models.map(([code,name,text,detail,assetId],i)=>{const inquiry=`${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like a quotation for ${code}.`)}`;return <article className="modelCard modelCardClickable" key={code} onClick={()=>window.location.href=detail}><div className="modelImage">{assetId==="p16-pro"?<img src="/laptops/p16-pro/gallery/01-product.png" alt="Colorful P16 Pro gaming laptop" loading="lazy" decoding="async"/>:<img src={assetId==="jz58"?"/laptops/jz58/gallery/01-product.jpg":assetId==="nh60"?"/laptops/nh60/gallery/01-main.png":`/laptops/${assetId}/gallery/01-main.webp`} alt={name} loading="lazy" decoding="async"/>}<span>{String(i+1).padStart(2,"0")}</span></div><div className="modelInfo" data-track-scope="gaming-model"><p className="modelCode">{code} · GAMING OEM / ODM</p><h2>{name}</h2><p className="productSummary">{text}. Built for custom branding and global B2B supply.</p><a className="viewDetails" href={detail} onClick={e=>e.stopPropagation()}>View product details ↗</a><div className="productFacts"><span><b>MOQ</b>1 pc</span><span><b>LEAD TIME</b>Confirm</span></div><a className="modelWhatsApp" href={inquiry} target="_blank" rel="noreferrer" onClick={e=>e.stopPropagation()}>Quote This Product on WhatsApp <b>↗</b></a></div></article>})}</div></section><section className="catalogCta" data-track-scope="gaming-laptops-catalog"><p>CAN&apos;T FIND THE EXACT CONFIGURATION?</p><h2>Tell us your target.<br/><span>We will match the platform.</span></h2><a href={`${whatsapp}${encodeURIComponent("Hello Weiboer, I need help choosing a gaming laptop platform.")}`} target="_blank" rel="noreferrer">Chat on WhatsApp <b>↗</b></a></section><CategorySeoContent category="gaming" items={models.map(([code, name, , detail]) => ({ code, name, path: detail }))} /></main>}
