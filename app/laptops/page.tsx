"use client";

import { useState } from "react";
import "./laptops.css";
import "./nav.css";
import "../product-nav.css";
import "./product-grid.css";
import "./product-typography.css";
import "./logo.css";
import "./mobile.css";
import "../category-seo.css";
import CategorySeoContent from "../CategorySeoContent";

import { transferredGamingSlugs, transferredLaptops, transferredRuggedSlugs } from "./transferred-catalog";

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";

const laptopRankOrder = [
  "GX50", "DS15", "YG11", "FD16", "NUC GR180", "DS16", "P15", "P10",
  "FD15", "TX11", "N16", "GA10", "BT201", "CY006", "A7", "YG10",
  "HL16", "MAX16", "A9", "A108", "AMD-156", "XI33", "F158G", "P225",
  "N17", "AI-156", "N18", "S15", "TU46", "A110", "NC14", "P8",
  "GN16", "FD14", "TU78", "TU14", "A107", "YG14", "FD10", "R215",
];

const rawModels: Array<{code:string;displayName:string;title:string;main:string;specs?:string;tone:string;tags:string[];detail:string;sourceUrl?:string;moq?:string;leadTime?:string}> = [
  ...Object.entries(transferredLaptops).filter(([slug]) => !transferredGamingSlugs.includes(slug) && !transferredRuggedSlugs.includes(slug)).map(([slug, product]) => ({
    code: product.code, displayName: product.h1, title: product.title, main: product.galleryImages![0],
    tone: "directTone", tags: product.highlights, detail: `/laptops/${slug}`,
  })),
  {
    code: "NUC GR180",
    displayName: "15.6-inch Intel Business Laptop",
    title: "15.6 Inch Intel Core i5 / i7 Business Laptop with WiFi 6, Fingerprint and 64GB DDR4",
    main: "/laptops/wb-lt-02/gallery/01-hero.webp",
    specs: "/laptop-model-02-specs.png",
    tone: "nucTone",
    tags: ["15.6-inch business notebook", "Intel i5-1235U / i7-13620H", "Up to 64GB DDR4 & 4TB SSD", "Wi-Fi 6 + fingerprint"],
    detail: "/laptops/wb-lt-02",
  },
  {
    code: "GX50",
    displayName: "Intel Core i9 Business Laptop",
    title: "15.6 Inch Intel Core i9 Business Laptop with RJ45, 64GB DDR4 and Fingerprint Unlock",
    main: "/laptops/wb-lt-03/gallery/01-hero.webp",
    specs: "/laptop-model-03-specs.png",
    tone: "directTone",
    tags: ["15.6-inch Intel Core i9 platform", "i9-11900H / i9-12900HK", "RJ45 + Type-C", "Up to 64GB DDR4"],
    detail: "/laptops/wb-lt-03",
  },
  {
    code: "DS15",
    displayName: "15.6-inch Dual-Screen Touch Laptop",
    title: "15.6 Inch + 7 Inch Dual-Screen Laptop with Intel N100 / N150, RGB Keyboard and Fingerprint",
    main: "/laptops/wb-lt-04/gallery/01-main.webp",
    specs: "/laptop-model-04-specs.png",
    tone: "gamingTone",
    tags: ["15.6\" + 7\" touch dual screen", "Intel N100 / N150", "RGB backlit keyboard", "Pluggable 2MP camera"],
    detail: "/laptops/wb-lt-04",
  },
  {
    code: "GA10", displayName: "GA10 10.5-inch 3-in-1 Mini Laptop", title: "10.5-inch touch tablet, mini laptop and handheld gaming device with Intel N95", main: "/laptops/ga10/gallery/01-main.jpg", tone: "directTone", tags: ["10.5-inch 1920 × 1280 touchscreen", "Intel N95", "Removable keyboard and controller handles"], detail: "/laptops/ga10", sourceUrl: "https://www.alibaba.com/product-detail/10-5-Inch-Windows11-Intel-N95_1601313748327.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "AMD-156", displayName: "AMD-156 Ryzen 7 Business Laptop", title: "15.6-inch FHD business laptop with AMD Ryzen 7 2700U", main: "/laptops/amd-156/gallery/01-main.png", tone: "directTone", tags: ["15.6-inch 1920 × 1080", "AMD Ryzen 7 2700U", "Radeon Vega graphics"], detail: "/laptops/amd-156", sourceUrl: "https://www.alibaba.com/product-detail/Laptop-Rayzen-7-AMD156-15-6_1601965589630.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "P15", displayName: "P15 Intel N95 Laptop", title: "15.6-inch FHD Intel N95 laptop with two product styles", main: "/laptops/p15/gallery/01-business.jpg", tone: "nucTone", tags: ["15.6-inch 1920 × 1080", "Intel N95", "Business and pink student styles"], detail: "/laptops/p15", sourceUrl: "https://www.alibaba.com/product-detail/Laptop-Under-10000-P15-15-6_1601964743426.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "FD15", displayName: "FD15 Dual 14-inch Touch Laptop", title: "Dual 14-inch Yoga touch laptop with Intel N150", main: "/laptops/fd15/gallery/01-main.jpg", tone: "dualTone", tags: ["Dual 14-inch 1920 × 1200 touch screens", "Intel N150", "Wi-Fi 6 + Bluetooth 5.2"], detail: "/laptops/fd15", sourceUrl: "https://www.alibaba.com/product-detail/WIFI-6-5-2-14-Inch_1601014733639.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "YG10", displayName: "YG10 11-inch Yoga Touch Laptop", title: "11-inch 1920 × 1280 Yoga touch laptop with Intel N100", main: "/laptops/yg10/gallery/01-main.jpg", tone: "directTone", tags: ["11-inch Yoga touchscreen", "Intel N100", "DDR4 up to 32GB"], detail: "/laptops/yg10", sourceUrl: "https://www.alibaba.com/product-detail/2024-11-Inch-Slim-Yoga-Touch_1601338668387.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "YG14", displayName: "YG14 14-inch Yoga Business Laptop", title: "14-inch 1080p Yoga touch laptop with Intel N95", main: "/laptops/yg14/gallery/01-main.png", tone: "directTone", tags: ["14-inch 1920 × 1080 touchscreen", "Intel N95", "DDR4 16GB / 32GB"], detail: "/laptops/yg14", sourceUrl: "https://www.alibaba.com/product-detail/New-14-Inch-YOGA-Touch-Screen_1600822039182.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "A7", displayName: "A7 14-inch Student Laptop", title: "14-inch entry-level laptop with Intel Celeron N3350", main: "/laptops/a7/gallery/01-main.jpg", tone: "nucTone", tags: ["14-inch 1366 × 768", "Intel Celeron N3350", "6GB RAM"], detail: "/laptops/a7", sourceUrl: "https://www.alibaba.com/product-detail/Cheapest-OEM-14-Inch-Ordenador-Portatil_1600108497920.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "5 pcs",
  },
  {
    code: "MAX16", displayName: "MAX16 Triple-Screen Laptop", title: "16-inch + dual 10.5-inch triple-screen laptop, Core i5-12450H / i7-12700H", main: "/laptops/max16/gallery/01-main.jpg", tone: "directTone", tags: ["16-inch + dual 10.5-inch IPS displays", "Core i5-12450H / i7-12700H options", "Windows 11 Pro"], detail: "/laptops/max16", sourceUrl: "https://www.alibaba.com/product-detail/Tri-Screen-for-Laptop-MAX16-16_1601971801368.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc", leadTime: "8 days",
  },
  {
    code: "S15", displayName: "S15 15.6-inch Student Laptop", title: "15.6-inch student laptop with Intel N5095 / Celeron J4105 versions", main: "/laptops/s15/gallery/01-main.jpg", tone: "nucTone", tags: ["Two S15 product versions", "Intel N5095 / Celeron J4105", "Memory and display vary by version"], detail: "/laptops/s15", sourceUrl: "https://www.alibaba.com/product-detail/Laptop-for-Students-and-Education-S15_1601967837686.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "P10", displayName: "P10 10.1-inch Yoga 2-in-1 Laptop", title: "10.1-inch 1920 × 1200 Yoga 2-in-1 touch laptop, Core i3-1215U", main: "/laptops/p10/gallery/01-main.jpg", tone: "directTone", tags: ["10.1-inch IPS touchscreen", "1920 × 1200", "Intel Core i3-1215U"], detail: "/laptops/p10", sourceUrl: "https://www.alibaba.com/product-detail/Laptop-Book-P10-10-Inch-Yoga_1601966720231.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc",
  },
  {
    code: "P8", displayName: "P8 8-inch Yoga 2-in-1 Laptop", title: "8-inch Yoga 2-in-1 touch laptop, Intel N95 / N100", main: "/laptops/p8/gallery/01-main.jpg", tone: "nucTone", tags: ["8-inch 1280 × 800 touchscreen", "Intel N95 / N100 options", "DDR5 12GB"], detail: "/laptops/p8", sourceUrl: "https://www.alibaba.com/product-detail/P8-8-Inch-Yoga-2-in_1601966652704.html?spm=a2747.product_manager.0.0.3a0d71d2L7JdBO", moq: "1 pc", leadTime: "7 days",
  },
  {
    code: "FD16", displayName: "16-inch Dual-Screen i5 Laptop", title: "16-inch Dual-Screen Laptop OEM with Intel Core i5-12450H", main: "/laptops/wb-lt-09/gallery/01-main.webp", tone: "dualTone", tags: ["Dual 16-inch touch displays", "Intel Core i5-12450H", "DDR4 up to 64GB"], detail: "/laptops/dual-screen/wb-lt-09",
  },
  {
    code: "DS16", displayName: "16-inch + 14-inch Dual-Screen Laptop", title: "16-inch + 14-inch Dual-Screen Laptop OEM / ODM Platform", main: "/laptops/wb-lt-10/gallery/01-main.webp", tone: "dualTone", tags: ["16-inch + 14-inch display platform", "IPS touchscreen", "OEM / ODM ready"], detail: "/laptops/dual-screen/wb-lt-10",
  },
  {
    code: "FD14", displayName: "14.1-inch Dual-Screen Touch Laptop", title: "14.1-inch Dual-Screen Touch Laptop OEM with Intel N100 and 2K IPS Displays", main: "/laptops/fd14/gallery/01-main.jpg", tone: "dualTone", tags: ["Dual 14.1-inch 2K touch displays", "Intel Alder Lake-N N100", "360° Yoga hinge"], detail: "/laptops/dual-screen/fd14",
  },
  {
    code: "YG11", displayName: "11.6-inch Folding Touch Laptop", title: "11.6-inch Folding Touch Laptop OEM with Intel Celeron N4020", main: "/laptops/yg11/gallery/01-product.jpg", tone: "directTone", tags: ["11.6-inch touch display", "Intel Celeron N4020", "Compact Yoga platform"], detail: "/laptops/yg11",
  },
  {
    code: "N16", displayName: "16-inch Intel N5095 Business Laptop", title: "16-inch Intel N5095 Business Laptop OEM with 12GB RAM", main: "/laptops/n16/gallery/01-product.jpg", tone: "nucTone", tags: ["16-inch IPS display", "Intel Celeron N5095", "Backlit keyboard"], detail: "/laptops/n16",
  },
  {
    code: "AI-156", displayName: "AI-156 15.6-inch Intel Core Ultra AI Laptop", title: "AI-156 15.6-inch Intel Core Ultra Laptop OEM with DDR5 and Wi-Fi 6", main: "/assets/images/ai-156-main.jpg", tone: "directTone", tags: ["15.6-inch FHD IPS", "Intel Core Ultra options; confirm exact CPU", "DDR5 24GB / 32GB", "Wi-Fi 6"], detail: "/laptops/ai-156", sourceUrl: "https://www.alibaba.com/product-detail/Brand-New-15-6-Inch-Intel_1600821915618.html?spm=a2747.product_manager.0.0.408071d2CkJiDh", moq: "1 pc", leadTime: "Confirm",
  },
  {
    code: "F158G", displayName: "F158G 15.6-inch Intel Core i7 Business Laptop", title: "F158G 15.6-inch FHD Intel Core i7-1165G7 Business Laptop", main: "/assets/images/f158g-main.jpg", tone: "nucTone", tags: ["15.6-inch FHD IPS", "Intel Core i7-1165G7", "DDR4 up to 32GB", "M.2 SSD up to 2TB"], detail: "/laptops/f158g", sourceUrl: "https://www.alibaba.com/product-detail/Wholesale-15-6-Inch-FHD-Laptop_1601991753548.html?spm=a2747.product_manager.0.0.408071d2CkJiDh", moq: "1 pc",
  },
  {
    code: "A9", displayName: "A9 14-inch Intel N5095 Business Laptop", title: "A9 14-inch FHD Intel N5095 Business Laptop with Windows 11", main: "/assets/images/a9-main.jpg", tone: "directTone", tags: ["14-inch FHD IPS", "Intel Jasper Lake N5095", "DDR4 up to 32GB", "M.2 SSD up to 2TB"], detail: "/laptops/a9", sourceUrl: "https://www.alibaba.com/product-detail/14-Inch-FHD-Windows-11-Laptop_1600854276913.html?spm=a2747.product_manager.0.0.408071d2CkJiDh", moq: "1 pc",
  },
];

const models = [...rawModels]
  .map((item) => ({ ...item, detail: item.detail.endsWith("/") ? item.detail : `${item.detail}/` }))
  .sort((a, b) => {
    const ai = laptopRankOrder.indexOf(a.code);
    const bi = laptopRankOrder.indexOf(b.code);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

export default function LaptopsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main className="laptopsPage">
    <header className={`laptopHeader${menuOpen ? " menuOpen" : ""}`}><a href="/" className="laptopBrand" aria-label="Weiboer home" onClick={() => setMenuOpen(false)}><img src="/weiboer-logo.png" alt="Weiboer" /></a><button className="laptopMenuToggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="laptop-navigation" onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button><nav id="laptop-navigation" className="laptopNav"><a href="/" onClick={() => setMenuOpen(false)}>Home</a><div className="productMenu"><button className="productMenuTrigger" type="button">Products</button><div className="productMenuList"><a href="/laptops/" onClick={() => setMenuOpen(false)}>Laptops</a><a href="/gaming-laptops/" onClick={() => setMenuOpen(false)}>Gaming Laptops</a><a href="/mini-pcs/" onClick={() => setMenuOpen(false)}>Mini PCs</a><a href="/tablets/" onClick={() => setMenuOpen(false)}>Android Tablets</a><a href="/industrial-equipment/" onClick={() => setMenuOpen(false)}>Industrial equipment</a><a href="/portable-monitors/" onClick={() => setMenuOpen(false)}>Portable Monitors</a><a href="/phones/" onClick={() => setMenuOpen(false)}>Phones</a><a href="/projectors/" onClick={() => setMenuOpen(false)}>Projectors</a><a href="/all-in-one-pcs/" onClick={() => setMenuOpen(false)}>All-in-One PCs</a><a href="/blog/" onClick={() => setMenuOpen(false)}>Buyer Guides</a></div></div><a href="/#about" onClick={() => setMenuOpen(false)}>OEM / ODM</a><a href="/#factory" onClick={() => setMenuOpen(false)}>Factory</a><a className="laptopMobileQuote" href={`${whatsapp}${encodeURIComponent("Hello Weiboer, I would like a laptop quotation.")}`} target="_blank" rel="noreferrer">Ask on WhatsApp ↗</a></nav><a href="/" className="backHome">← Back to home</a></header>
    <section className="laptopHero"><p>LAPTOPS / B2B PRODUCT CATALOG</p><h1>OEM &amp; ODM Laptops<br/><em>For Your Brand</em></h1><span>Low-MOQ laptop solutions for distributors, retailers and private-label programs. All models support OEM / ODM customization.</span></section>
    <section className="customBar"><b>LOW MOQ</b><b>LOGO &amp; BOOT LOGO</b><b>HARDWARE CONFIGURATION</b><b>KEYBOARD &amp; PACKAGING</b></section>
    <section className="laptopCatalog"><div className="catalogHeading"><p>AVAILABLE MODELS</p><h2>Choose your next<br/><span>laptop platform.</span></h2><span className="catalogIntro">Low-MOQ laptop platforms for distributors, retailers and private-label brands.</span></div>      <div className="laptopProductGrid">{models.map((model, index) => { const inquiry = `${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like a quotation for ${model.code}.`)}`; const detailUrl = model.detail; return <article className={`modelCard${detailUrl ? " modelCardClickable" : ""}`} key={model.code} role={detailUrl ? "link" : undefined} tabIndex={detailUrl ? 0 : undefined} onClick={() => { if (detailUrl) window.location.href = detailUrl; }} onKeyDown={(event) => { if (detailUrl && (event.key === "Enter" || event.key === " ")) window.location.href = detailUrl; }}>
      <div className="modelImage"><img src={model.main} alt={model.title} loading="lazy" decoding="async"/><span>{String(index + 1).padStart(2, "0")}</span></div>
      <div className="modelInfo" data-track-scope="laptops-model"><p className="modelCode">{model.code} · OEM / ODM READY</p><h2>{model.displayName}</h2><p className="productSummary">{model.tags.slice(0, 3).join(" · ")}. Built for custom branding and global B2B supply.</p>{detailUrl && <a className="viewDetails" href={detailUrl} onClick={(event) => event.stopPropagation()}>View product details ↗</a>}<div className="productFacts"><span><b>MOQ</b>{model.moq || "Confirm"}</span><span><b>LEAD TIME</b>{model.leadTime || "Confirm"}</span></div><a className="modelWhatsApp" href={inquiry} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>Quote This Product on WhatsApp <b>↗</b></a></div>
    </article>; })}</div></section>
    <CategorySeoContent category="laptops" items={models.map((model) => ({ code: model.code, name: model.displayName, path: model.detail }))} />
    <section className="catalogCta" data-track-scope="laptops-catalog"><p>CAN&apos;T FIND THE EXACT CONFIGURATION?</p><h2>Tell us your target.<br/><span>We will match the platform.</span></h2><a href={`${whatsapp}${encodeURIComponent("Hello Weiboer, I need help choosing a laptop platform.")}`} target="_blank" rel="noreferrer">Chat on WhatsApp <b>↗</b></a></section>
  </main>;
}
