"use client";

import { useState } from "react";
import "../../laptops/fd16/product-detail.css";
import "../../laptops/product-spec.css";
import "./buying.css";
import { ProductStructuredData } from "../../components/StructuredData";

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";
const productCode = "N5";
const title = "Intel N95 / N100 / N150 Mini PC — OEM / ODM Supplier";
const gallery = [
  "/mini-pcs/wb-mc-02/gallery/01-main.webp",
  "/mini-pcs/wb-mc-02/gallery/02-front.webp",
  "/mini-pcs/wb-mc-02/gallery/04-side.webp",
  "/mini-pcs/wb-mc-02/gallery/05-top.webp",
  "/mini-pcs/wb-mc-02/gallery/06-angle.webp",
];
const details = [
  "/mini-pcs/wb-mc-02/detail/01-spec-table.webp",
  "/mini-pcs/wb-mc-02/detail/02-product-studio.webp",
  "/mini-pcs/wb-mc-02/detail/03-front-ports.webp",
  "/mini-pcs/wb-mc-02/detail/04-rear-io.webp",
  "/mini-pcs/wb-mc-02/detail/05-n150-cpu.webp",
  "/mini-pcs/wb-mc-02/detail/06-triple-screen.webp",
  "/mini-pcs/wb-mc-02/detail/07-wireless.webp",
  "/mini-pcs/wb-mc-02/detail/08-compact-size.webp",
  "/mini-pcs/wb-mc-02/detail/09-port-compatibility.webp",
  "/mini-pcs/wb-mc-02/detail/10-type-c-power.webp",
  "/mini-pcs/wb-mc-02/detail/11-use-cases.webp",
  "/mini-pcs/wb-mc-02/detail/12-mini-size-performance.webp",
];
const specs: Array<[string, string]> = [
  ["CPU", "Intel Processor N95 / N100 / N150 (4C/4T options)"],
  ["Graphics", "Intel UHD Graphics, integrated graphics with shared memory"],
  ["Operating System", "Windows 10 Pro / Windows 11 Pro / Linux"],
  ["Memory", "12GB LPDDR5 4800MHz"],
  ["Storage", "M.2 2242 SATA / NVMe PCIe 3.0 SSD, up to 2TB"],
  ["Wireless", "Intel AX200 WiFi 6 + Bluetooth 5.2"],
  ["Video Output", "HDMI ×2 + DisplayPort 1.4, triple-screen 4K support"],
  ["Networking", "RJ45 ×2"],
  ["I/O Ports", "USB 3.2 ×3, Type-C ×2, HDMI ×2, DP 1.4 ×1, RJ45 ×2, audio ×1"],
  ["Color", "White"],
  ["Body", "Compact mini PC chassis"],
  ["Reference Model", "N5 (internal engineering code)"],
  ["Dimensions", "90 × 90 × 38.5 mm product size"],
  ["Package", "32.3 × 21.9 × 8.5 cm · approx. 1.5 kg gross"],
  ["Warranty", "1 year"],
  ["Certifications", "CE, RoHS"],
  ["Customization", "Logo and custom packaging add-ons per unit (currency and quantity scope confirmed in your quote); language and boot logo available"],
  ["MOQ", "1 pc for samples · bulk pricing available"],
  ["Lead Time", "About 7 days for standard orders; customization and bulk schedules are confirmed in your quotation"],
];
const cpuChoices = [
  ["N95 · Basic tasks", "Consider N95 for simple POS stations, browser-based work and light office tasks. Ask for an itemized quote to see whether it offers a cost advantage for your build."],
  ["N100 · Standard office fleet", "Start with N100 for shared desks, classrooms or routine office work. It has the same 3.4 GHz maximum turbo as N95 and a lower Intel processor power rating."],
  ["N150 · Compare for busier workloads", "Sample N150 alongside N100 if users run several browser tabs and office apps at the same time. Its maximum turbo is 3.6 GHz. Run your own apps to see whether the higher clock is worth the quoted price difference."],
];
const sampleInquiry = whatsapp + encodeURIComponent([
  "Hello Weiboer, I would like to quote an N5 mini PC sample.",
  "CPU (N95 / N100 / N150 / please recommend):",
  "RAM and SSD capacity:",
  "Operating system and license required:",
  "Sample quantity:",
  "Destination country and postal code:",
  "Please confirm the sample price, availability, shipping cost and dispatch date.",
].join("\n"));
const bulkInquiry = whatsapp + encodeURIComponent([
  "Hello Weiboer, please quote a bulk order for the N5 mini PC.",
  "CPU (N95 / N100 / N150 / please recommend):",
  "RAM, SSD capacity and operating system:",
  "Quantity or volume tiers to quote:",
  "Logo, boot logo and packaging requirements:",
  "Destination country and required delivery date:",
  "Please confirm unit pricing by quantity, bulk MOQ, production lead time and shipping terms.",
].join("\n"));

const sampleBulkTerms: Array<[string, string]> = [
  ["Request a sample", "Samples start at 1 unit. Send the CPU, RAM, SSD, operating system, sample quantity and destination postcode. Ask for the configuration sheet, sample price, shipping cost and dispatch date."],
  ["Request bulk pricing", "Send the exact build, estimated quantity, branding or packaging requirements, destination and delivery target. Ask for unit prices by quantity, bulk MOQ, production lead time and shipping terms."],
  ["Approve the build", "Test your apps, storage, ports and displays on the sample. Confirm the approved configuration and any branding in writing before bulk production."],
];
const supportTerms: Array<[string, string]> = [
  ["Warranty", "1 year standard warranty for the listed configuration. Confirm the warranty terms for your selected configuration in writing."],
  ["Certifications", "CE and RoHS listed for this platform."],
  ["How to start a claim", "Contact the Weiboer B2B team with your order reference, model, serial number and a description or photo of the fault."],
  ["Responsibility", "Freight, return and remedy terms for any claim are confirmed in writing with your project quotation."],
];
const specInquiry = `${whatsapp}${encodeURIComponent(`Hello Weiboer, please send the current configuration sheet for ${productCode}.`)}`;

const faqs: Array<[string, string]> = [
  [
    "Which Intel processor options are available?",
    "The platform supports Intel Processor N95, N100 and N150 configurations. Confirm the selected CPU, memory and storage combination with our B2B team before production.",
  ],
  [
    "Can this mini PC drive three 4K displays?",
    "The product detail specifies HDMI and DisplayPort outputs for multi-screen 4K workstations. We recommend confirming the exact display combination and refresh-rate requirement for your project before sampling.",
  ],
  [
    "What is the storage configuration?",
    "The unit uses an M.2 2242 SATA or NVMe PCIe 3.0 SSD platform with capacity options up to 2TB, depending on the selected configuration.",
  ],
  [
    "Can the product carry my brand?",
    "Yes. Weiboer supports logo printing, custom packaging, language selection and boot-logo configuration for OEM and private-label programs.",
  ],
  [
    "What is the minimum order quantity?",
    "The listing supports sample orders from 1 unit. Contact us for bulk pricing and the production schedule for your target configuration.",
  ],
];

export default function WBMC02Page() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const inquiry = `${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like a quotation for the ${productCode} Intel N95/N100/N150 mini PC.`)}`;
  return (
    <>
      <ProductStructuredData product={{ code: productCode, title, h1: title, description: "Intel N95/N100/N150 mini PC with LPDDR5, WiFi 6, dual LAN and multi-screen output." }} category="mini-pcs" slug="wb-mc-02" faqs={faqs} />
      <main className="detailPage">
      <header className={`detailHeader${menuOpen ? " menuOpen" : ""}`}>
        <a className="detailLogo" href="/"><img src="/weiboer-logo.png" alt="Weiboer" /></a>
        <button className="detailMenuToggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="mc02-detail-navigation" onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav id="mc02-detail-navigation"><a href="/" onClick={() => setMenuOpen(false)}>Home</a><a href="/mini-pcs/" onClick={() => setMenuOpen(false)}>Products</a><a href="/#about" onClick={() => setMenuOpen(false)}>OEM / ODM</a><a href="/#factory" onClick={() => setMenuOpen(false)}>Factory</a></nav>
        <a className="detailQuote" href={inquiry} target="_blank" rel="noreferrer">Get a Quotation</a>
      </header>

      <section className="productOverview" data-track-event="whatsapp-wb-mc-02">
        <div className="galleryWrap">
          <div className="mainProductImage"><img src={gallery[active]} alt={`${productCode} Intel mini PC view ${active + 1}`} width="1600" height="1600" loading="eager" decoding="async" /></div>
          <div className="thumbnailRow">{gallery.map((image, index) => <button className={active === index ? "active" : ""} key={image} onClick={() => setActive(index)} aria-label={`Show product image ${index + 1}`}><img src={image} alt={`${productCode} Intel mini PC thumbnail ${index + 1}`} width="260" height="260" loading="eager" decoding="async" /></button>)}</div>
        </div>
        <div className="productSummaryPanel">
          <p className="detailEyebrow">WEIBOER / {productCode} · INTEL N-SERIES MINI PC PLATFORM</p>
          <h1>{title}</h1>
          <p className="detailLead">A compact Intel mini PC for office deployment, remote workstations, digital signage, learning and multi-screen projects. Choose N95, N100 or N150 with custom branding and packaging.</p>
          <div className="detailHighlights"><span>Intel N95 / N100 / N150</span><span>12GB LPDDR5</span><span>Up to 2TB M.2 SSD</span><span>WiFi 6 + dual LAN</span><span>Triple-screen 4K</span></div>
          <div className="detailFacts"><div><b>SAMPLE MOQ</b><strong>1 unit</strong></div><div><b>BULK ORDERS</b><strong>Pricing by quotation</strong></div></div>
          <div className="detailRelatedLinks">
            <a href="/mini-pcs/">Compare mini PCs ↗</a>
            <a href="/blog/intel-n95-n100-n150-mini-pc-laptop-buyer-guide/">N95 vs N100 vs N150 Guide ↗</a>
            <a href="/blog/mini-pc-picks-by-use-case/">Mini PC Picks by Use Case ↗</a>
          </div>
          <div className="n5BuyingActions">
            <a className="detailWhatsapp" href={sampleInquiry} target="_blank" rel="noreferrer" data-track-event="whatsapp-wb-mc-02-sample">Chat on WhatsApp for a Sample <b>↗</b></a>
            <a className="detailWhatsapp n5BulkQuote" href={bulkInquiry} target="_blank" rel="noreferrer" data-track-event="whatsapp-wb-mc-02-bulk">Get Bulk Pricing <b>↗</b></a>
          </div>
          <p className="customizationNote">Product logo · Boot logo · OS language · Hardware configuration · Retail packaging</p>
        </div>
      </section>

      <section className="detailSpecs" aria-labelledby="n5-cpu-heading">
        <div className="specHead">
          <h2 id="n5-cpu-heading">Which N5 Mini PC configuration should you choose?</h2>
          <p className="n5CpuNote">All three CPUs have four cores and four threads. Compare the same RAM, SSD and OS when requesting prices. Processor power ratings describe the CPU. Ask for whole-unit power measurements if energy use matters to your project.</p>
          <a href="https://www.intel.com/content/www/us/en/support/articles/000100305/processors.html">See Intel processor specifications ↗</a>
        </div>
        <div className="specGrid">
          {cpuChoices.map(([label, details]) => <dl key={label}><dt>{label}</dt><dd>{details}</dd></dl>)}
        </div>
      </section>

      <section className="detailSpecs" aria-label="Sample and bulk order terms"><div className="specHead"><p>SAMPLE &amp; BULK ORDER TERMS · {productCode}</p><h2>How to move from sample<br /><span>to bulk order.</span></h2></div><div className="specGrid">{sampleBulkTerms.map(([label, value]) => <dl key={label}><dt>{label}</dt><dd>{value}</dd></dl>)}</div></section>

      <section className="detailIntro"><p>PRODUCT DETAILS</p><h2>Compact computing.<br /><span>Ready for your brand.</span></h2></section>
      <section className="detailImages">{details.map((image, index) => <img src={image} alt={`${productCode} product detail ${index + 1}`} key={image} width="1400" height="1400" loading="lazy" decoding="async" />)}</section>

      <section className="detailSpecs"><div className="specHead"><p>TECHNICAL SPECIFICATIONS · {productCode}</p><h2>Flexible configurations for<br /><span>every compact workstation.</span></h2></div><div className="specGrid">{specs.map(([label, value]) => <dl key={label}><dt>{label}</dt><dd>{value}</dd></dl>)}</div></section>
      <section className="detailFaq"><div className="faqHead"><p>FAQ · N5 OEM / ODM</p><h2>Buyer questions,<br /><span>answered before sampling.</span></h2></div><div className="faqList">{faqs.map(([question, answer]) => <article className="faqItem" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></section>
      <section className="detailBottomCta" data-track-event="whatsapp-wb-mc-02-cta"><p>LOW MOQ · OEM / ODM · FACTORY DIRECT</p><h2>Ready to launch your<br /><span>mini PC product line?</span></h2><a href={inquiry} target="_blank" rel="noreferrer">Ask for {productCode} specifications on WhatsApp <b>↗</b></a></section>
      <section className="detailSpecs" aria-label="Warranty and support"><div className="specHead"><p>WARRANTY &amp; SUPPORT · {productCode}</p><h2>Who to contact<br /><span>if something goes wrong.</span></h2></div><div className="specGrid">{supportTerms.map(([label, value]) => <dl key={label}><dt>{label}</dt><dd>{value}</dd></dl>)}</div></section>
      <section className="detailBottomCta" data-track-event="whatsapp-wb-mc-02-request"><p>SPECIFICATION SHEET · {productCode}</p><h2>Request the current<br /><span>configuration sheet.</span></h2><a href={specInquiry} target="_blank" rel="noreferrer">Request the Current Configuration Sheet <b>↗</b></a></section>

    </main>
    </>
  );
}
