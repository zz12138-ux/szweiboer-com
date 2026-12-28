"use client";

import { useState } from "react";
import "../../laptops/fd16/product-detail.css";
import "../../laptops/product-spec.css";
import { ProductStructuredData } from "../../components/StructuredData";

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";
const code = "MK800";
const gallery = [
  "/assets/images/mini-pcs/wb-mc-05-01.webp",
  "/assets/images/mini-pcs/wb-mc-05-02.webp",
  "/assets/images/mini-pcs/common/common-01.jpg",
  "/assets/images/mini-pcs/common/common-02.jpg",
  "/assets/images/mini-pcs/common/common-03.jpg",
  "/assets/images/mini-pcs/common/common-04.jpg",
];
const details = Array.from(
  { length: 12 },
  (_, index) => `/assets/images/mini-pcs/wb-mc-05-detail-${String(index + 1).padStart(2, "0")}.webp`,
);
const specs: Array<[string, string]> = [
  ["CPU Options", "Intel Core i3-8130U / i5-7200U / i5-8250U / i7-8550U / i7-1165G7"],
  ["Chipset", "Intel Kaby Lake / Tiger Lake PCH"],
  ["Graphics", "Intel HD Graphics 620 / UHD Graphics 620 / Iris Xe Graphics (by CPU)"],
  ["Memory", "Dual DDR4 SO-DIMM slots (32GB / up to 64GB listed; confirm per CPU tier before order)"],
  ["Storage", "1 × mSATA + 1 × 2.5-inch SATA SSD/HDD"],
  ["Networking", "Dual Intel I225 2.5G RJ45 LAN + dual-antenna WiFi (optional 4G module slot)"],
  ["Serial Ports", "6 × RS232 DB9 COM (COM1 / COM2 support jumper voltage selection)"],
  ["Video Output", "1 × HDMI + 1 × VGA (mirror and extended dual display)"],
  ["USB & Audio", "4 × USB 3.0, 4 × USB 2.0, Mic-in, Line-out"],
  ["Boot & Power Control", "AMI BIOS, ACPI, PXE network boot, Wake-on-LAN (WOL), auto power-on"],
  ["Operating System", "Windows 8 / Windows 10, Windows Server 2008 / 2012, Linux / Ubuntu"],
  ["Cooling & Chassis", "Fanless full-aluminum finned enclosure, wall-mount / VESA ready"],
  ["Dimensions", "210 × 150 × 54 mm (confirm exact bracket dimensions on sample)"],
  ["Reference Model", "MK800 / MU10 / X55140M"],
  ["Warranty", "1 year"],
  ["MOQ", "1 pc for sample · bulk OEM/ODM pricing available"],
];
const faqs: Array<[string, string]> = [
  [
    "Which processor options are available on the MK800 fanless platform?",
    "The platform supports Intel Core i3-8130U, i5-7200U, i5-8250U, i7-8550U and i7-1165G7 configurations. Share your OS and workload so we can quote the matching CPU and memory tier.",
  ],
  [
    "How are the 6 RS232 serial ports configured?",
    "All six serial ports use standard DB9 RS232 connectors for PLC, barcode scanner, scale and kiosk peripherals, with COM1 and COM2 supporting voltage regulation settings.",
  ],
  [
    "Does it support 24/7 unattended boot features like PXE and Auto Power-On?",
    "Yes. AMI BIOS supports PXE diskless boot, Wake-on-LAN (WOL) and automatic power-on after power restoration for unattended kiosks and industrial cabinets.",
  ],
  [
    "Why do the listing graphics show 32GB while the attribute table lists up to 64GB DDR4?",
    "Maximum supported memory depends on the selected Kaby Lake or Tiger Lake processor board. Confirm whether your build requires 16GB, 32GB or 64GB before sampling.",
  ],
  [
    "What is the minimum order quantity and customization scope?",
    "Sample orders start at 1 unit. Chassis logo, boot logo, BIOS defaults, OS image preload and custom packaging are available for OEM/ODM projects.",
  ],
];

export default function WBMC05Page() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const inquiry = `${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like specs and an OEM quotation for the ${code} fanless industrial mini PC (dual 2.5G LAN, 6x RS232 COM).`)}`;
  return (
    <>
      <ProductStructuredData
        product={{
          code,
          title: "MK800 Fanless Industrial Mini PC OEM | i7-8550U, Dual 2.5G LAN, 6x RS232",
          h1: "MK800 Fanless Industrial Mini PC — Dual 2.5G LAN & 6× RS232",
          description:
            "Fanless aluminum industrial mini PC with Intel Core i3/i5/i7 options, dual Intel 2.5G LAN, 6 RS232 COM ports, mSATA + 2.5-inch SATA, PXE and WOL.",
          imagePath: "/assets/images/mini-pcs/wb-mc-05-01.webp",
        }}
        category="mini-pcs"
        slug="wb-mc-05"
        faqs={faqs}
      />
      <main className="detailPage">
        <header className={`detailHeader${menuOpen ? " menuOpen" : ""}`}>
          <a className="detailLogo" href="/" onClick={() => setMenuOpen(false)}>
            <img src="/weiboer-logo.png" alt="Weiboer" />
          </a>
          <button
            className="detailMenuToggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mc05-detail-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <nav id="mc05-detail-navigation">
            <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="/mini-pcs/" onClick={() => setMenuOpen(false)}>Products</a>
            <a href="/#about" onClick={() => setMenuOpen(false)}>OEM / ODM</a>
            <a href="/#factory" onClick={() => setMenuOpen(false)}>Factory</a>
          </nav>
          <a className="detailQuote" href={inquiry} target="_blank" rel="noreferrer">
            Get a Quotation
          </a>
        </header>

        <section className="productOverview" data-track-event="whatsapp-wb-mc-05">
          <div className="galleryWrap">
            <div className="mainProductImage">
              <img
                src={gallery[active]}
                alt={`${code} fanless industrial mini PC view ${active + 1}`}
                width="1600"
                height="1600"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="thumbnailRow">
              {gallery.map((x, i) => (
                <button
                  className={active === i ? "active" : ""}
                  key={x}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={x} alt={`${code} industrial mini PC thumbnail ${i + 1}`} width="260" height="260" loading="eager" />
                </button>
              ))}
            </div>
          </div>
          <div className="productSummaryPanel">
            <p className="detailEyebrow">WEIBOER / {code} · FANLESS INDUSTRIAL MINI PC</p>
            <h1>MK800 Fanless Industrial Mini PC — OEM / ODM Ready</h1>
            <p className="detailLead">
              Sealed aluminum fanless box PC built for POS terminals, self-service kiosks, PLC cabinets and edge gateways, with 6 RS232 serial ports, dual 2.5G LAN, PXE and Wake-on-LAN.
            </p>
            <div className="detailHighlights">
              <span>Core i3 / i5 / i7 Options</span>
              <span>Dual 2.5G LAN</span>
              <span>6 × RS232 COM</span>
              <span>PXE · WOL · Fanless</span>
            </div>
            <div className="detailFacts">
              <div>
                <b>MOQ</b>
                <strong>1 pc</strong>
              </div>
              <div>
                <b>WARRANTY</b>
                <strong>1 year</strong>
              </div>
            </div>
            <div className="detailRelatedLinks">
              <a href="/mini-pcs/">Compare mini PCs ↗</a>
              <a href="/blog/wb-mc-05-fanless-industrial-mini-pc-serial-ports-buyer-guide/">6x RS232 Industrial Mini PC Guide ↗</a>
              <a href="/blog/mini-pc-os-choice-windows-linux-buyer-guide/">Windows vs Linux Mini PC Guide ↗</a>
            </div>
            <a className="detailWhatsapp" href={inquiry} target="_blank" rel="noreferrer">
              Chat on WhatsApp <b>↗</b>
            </a>
            <p className="customizationNote">
              Chassis logo · BIOS &amp; boot logo · Preloaded Windows / Linux image · Custom packaging
            </p>
          </div>
        </section>

        <section className="detailIntro">
          <p>PRODUCT DETAILS · {code}</p>
          <h2>
            Sealed fanless cooling.<br />
            <span>Built for 24/7 industrial I/O.</span>
          </h2>
        </section>

        <section className="detailImages">
          {details.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`${code} fanless industrial mini PC detail ${index + 1}`}
              width="1200"
              height="1600"
              loading="lazy"
              decoding="async"
            />
          ))}
        </section>

        <section className="detailSpecs">
          <div className="specHead">
            <p>TECHNICAL SPECIFICATIONS · {code}</p>
            <h2>
              Industrial serial &amp; LAN connectivity<br />
              <span>configured for your deployment.</span>
            </h2>
          </div>
          <div className="specGrid">
            {specs.map(([a, b]) => (
              <dl key={a}>
                <dt>{a}</dt>
                <dd>{b}</dd>
              </dl>
            ))}
          </div>
        </section>

        <section className="detailFaq">
          <div className="faqHead">
            <p>FAQ · {code} OEM / ODM</p>
            <h2>
              Deployment questions,<br />
              <span>answered before sampling.</span>
            </h2>
          </div>
          <div className="faqList">
            {faqs.map(([a, b]) => (
              <article className="faqItem" key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="detailBottomCta" data-track-event="whatsapp-wb-mc-05-cta">
          <p>LOW MOQ · FANLESS INDUSTRIAL · FACTORY DIRECT</p>
          <h2>
            Ready to test {code} in your<br />
            <span>kiosk or control cabinet?</span>
          </h2>
          <a href={inquiry} target="_blank" rel="noreferrer">
            Ask for {code} specifications on WhatsApp <b>↗</b>
          </a>
        </section>
      </main>
    </>
  );
}
