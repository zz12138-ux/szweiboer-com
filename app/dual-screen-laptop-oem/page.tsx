import type { Metadata } from "next";
import { categoryItemListJsonLd, JsonLd } from "../components/StructuredData";
import "./page.css";
import DualOemInquiryForm from "./DualOemInquiryForm";

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";

export const metadata: Metadata = {
  title: "Dual-Screen Laptop OEM & ODM Platforms | Weiboer",
  description: "Compare FD16, DS16 and FD14 dual-screen laptops for OEM orders. Check display layouts, touch options and sample tests before you request a quote.",
  alternates: { canonical: "/dual-screen-laptop-oem/" },
  openGraph: {
    title: "Dual-Screen Laptop OEM & ODM Platforms | Weiboer",
    description: "Compare dual-screen laptop platforms, sample terms and branding options for OEM projects.",
    url: "/dual-screen-laptop-oem/",
    type: "website",
  },

};

const inquiry = `${whatsapp}${encodeURIComponent("Hello Weiboer, I need a dual-screen laptop OEM quote.\n\nTarget market: \nEstimated quantity: \nPreferred platform: FD16 / DS16 / FD14 / Need recommendation\nNeed logo, keyboard language or packaging: ")}`;
const modelInquiry = (model: string) => `${whatsapp}${encodeURIComponent(`Hello Weiboer, I would like the current specifications and sample terms for ${model}.\n\nTarget market: \nEstimated quantity: \nProduct page: https://www.szweiboer.com/dual-screen-laptop-oem/`)}`;


const steps = [
  ["1", "Share the buyer brief", "Tell us the target market, quantity, use case, required Windows workflow and preferred display arrangement."],
  ["2", "Confirm the sample", "Lock the CPU, memory, storage, display behavior, ports, keyboard language, logo and packaging before sampling."],
  ["3", "Approve for production", "Use the approved sample, configuration sheet and branding proof as the reference for the bulk order."],
];

const sampleToBulk = [
  ["Sample configuration confirmation", "Agree the platform, CPU, memory, storage, display and branding scope in writing."],
  ["Sample evaluation", "Test display layout, Windows extended-display behavior, ports and packaging on the physical sample."],
  ["Frozen order specification", "Freeze the approved configuration, keyboard language and packaging as the bulk reference."],
  ["Production inspection", "Inspect production units against the frozen specification before shipment."],
  ["After-sales handling", "Report defects with model, batch and photos to the B2B contact for warranty review."],
];

const platforms = [
  { name: "FD16", href: "/laptops/dual-screen/wb-lt-09/" },
  { name: "DS16", href: "/laptops/dual-screen/wb-lt-10/" },
  { name: "FD14", href: "/laptops/dual-screen/fd14/" },
];

const comparison = [
  ["Typical fit", "Two equally sized work areas", "Larger primary workspace with a smaller secondary panel", "Smaller foldable setup for travel or demos"],
  ["Display layout", "Two 16-inch IPS panels, 1920 × 1200 listed", "16.1-inch IPS main panel (1920 × 1200) and 14-inch secondary panel", "Two 14.1-inch IPS panels, 2240 × 1440 listed"],
  ["Touch", "Both panels listed as touch", "Secondary touch listed. Confirm main-panel touch for your build.", "Both panels listed as touch"],
  ["Processor", "Intel Core i5-12450H listed", "Confirm CPU for your build", "Intel Processor N100 listed"],
  ["Memory", "DDR4 up to 64 GB listed", "DDR4 up to 64 GB listed", "DDR4 up to 32 GB listed"],
];

const faqs: Array<[string, string]> = [
  ["What should I confirm before ordering a dual-screen laptop sample?", "Confirm the display layout, Windows extended-display behavior, touch behavior if selected, hinge operation, CPU, memory, storage, ports, keyboard language, branding and packaging."],
  ["Can a dual-screen laptop be private labeled?", "The current platforms support OEM and ODM discussions for product logo, boot logo, configuration, keyboard language and retail packaging. Confirm the final scope before sampling."],
  ["What is the minimum order quantity?", "Catalog samples can begin from 1 pc. Confirm the final bulk MOQ, configuration and production lead time for the selected platform before placing an order."],
  ["Can the secondary panel work as an extended Windows display?", "Confirm Extend mode on the sample with your chosen Windows image and drivers. Move an app window between panels, then check that the display arrangement still works after sleep and restart."],
  ["Which dual-screen laptop panels support touch?", "FD16 and FD14 list touch on both panels. DS16 lists touch on its 14-inch secondary screen. Ask for written confirmation of main-screen touch on the DS16 build you quote."],
  ["How should I test a dual-screen laptop sample before approving a bulk order?", "Run your own apps across both panels, test touch on each specified screen, and open the hinge through your intended working positions. Check the required ports and driver setup using the same accessories and Windows image planned for deployment."],
];

export default function DualScreenLaptopOemPage() {
  const schemaData = categoryItemListJsonLd({
    name: "Dual-Screen Laptop OEM & ODM Platforms",
    description:
      "Compare Weiboer FD16 (dual 16-inch), DS16 (16-inch + 14-inch) and FD14 (foldable dual 14.1-inch) dual-screen laptop platforms for OEM sampling and private-label orders.",
    urlPath: "/dual-screen-laptop-oem/",
    items: platforms.map((platform) => ({ code: platform.name, name: `${platform.name} Dual-Screen Laptop OEM Platform`, path: platform.href })),
    breadcrumbItems: [
      { name: "Home", path: "/" },
      { name: "Dual-Screen Laptop OEM", path: "/dual-screen-laptop-oem/" },
    ],
    faqs,
  });

  return (
    <>
      <JsonLd data={schemaData} />
      <main className="dualOemPage">
      <header className="dualOemHeader">
        <a className="dualOemLogo" href="/" aria-label="Weiboer home"><img src="/weiboer-logo.png" alt="Weiboer" /></a>
        <nav>
          <a href="/">Home</a>
          <a href="/laptops/">Laptops</a>
          <a href="/blog/">Buyer Guides</a>
          <a href="/#about">OEM / ODM</a>
        </nav>
        <a className="dualOemHeaderCta" href={inquiry} target="_blank" rel="noreferrer">Request OEM Quote</a>
      </header>

      <section className="dualOemHero" data-track-event="whatsapp-dual-screen-oem">
        <div>
          <p className="dualOemEyebrow">DUAL-SCREEN LAPTOP OEM MANUFACTURER</p>
          <h1>Dual-Screen Laptop Platforms<br /><span>for OEM Projects.</span></h1>
          <p className="dualOemLead">Compare current dual-screen platforms, confirm the sample configuration and turn a two-screen workflow into a branded product program for your market.</p>
          <div className="dualOemActions">
            <a className="dualOemPrimary" href={inquiry} target="_blank" rel="noreferrer">Get Specs &amp; OEM Quote <b>↗</b></a>
            <a className="dualOemSecondary" href="#platforms">Compare platforms</a>
          </div>
        </div>
        <aside className="dualOemHeroAside">
          <p>BUYER START POINT</p>
          <h2>Approve the sample,<br /><span>not just the image.</span></h2>
          <ul>
            <li>Display arrangement and Windows behavior</li>
            <li>Hinge, thermals, ports and accessories</li>
            <li>Logo, keyboard language and packaging</li>
            <li>MOQ, sample timing and warranty process</li>
          </ul>
        </aside>
      </section>

      <section className="dualOemBar"><b>SAMPLE FROM 1 PC</b><b>OEM / ODM PROGRAMS</b><b>CONFIGURATION CONFIRMATION</b><b>PRIVATE-LABEL PACKAGING</b></section>

      <section className="dualOemSection" id="platforms">
        <p className="dualOemEyebrow">CURRENT DUAL-SCREEN PLATFORMS</p>
        <h2>Start with a platform.<br /><span>Confirm the final build.</span></h2>
        <p className="dualOemNote">Choose FD16 for two equal screens, DS16 when you want a larger main screen and a smaller secondary screen, or FD14 when portability matters. Confirm the exact configuration on the sample before approving a bulk order.</p>
        <div className="dualOemCompare" role="region" aria-label="Dual-screen platform comparison" tabIndex={0}>
          <table aria-label="Compare FD16, DS16 and FD14">
            <thead>
              <tr><th scope="col">Configuration</th>{platforms.map(({ name }) => <th key={name} scope="col">{name}</th>)}</tr>
            </thead>
            <tbody>
              {comparison.map(([label, ...values]) => (
                <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={platforms[index].name}>{value}</td>)}</tr>
              ))}
              <tr>
                <th scope="row">Details and sample requests</th>
                {platforms.map(({ name, href }) => (
                  <td key={name}><a href={href}>View {name} details</a><br /><a href={modelInquiry(name)} target="_blank" rel="noreferrer">Ask about a {name} sample</a></td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="dualOemNote"><a className="dualOemSecondary" href="#inquiry-form">Send your OEM project brief</a></p>
      </section>

      <section className="dualOemSection dualOemProcess">
        <p className="dualOemEyebrow">OEM SAMPLE PROCESS</p>
        <h2>Move from requirement<br /><span>to approved configuration.</span></h2>
        <div className="dualOemSteps">{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="dualOemSection dualOemBulk">
        <p className="dualOemEyebrow">FROM SAMPLE TO BULK ORDER</p>
        <h2>Sample quantity is not<br /><span>the bulk MOQ.</span></h2>
        <p className="dualOemNote">Sample orders can start from 1 pc. Bulk MOQ and customization scope are confirmed separately for each configuration.</p>
        <ol>{sampleToBulk.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="dualOemSection dualOemForm" id="inquiry-form">
        <p className="dualOemEyebrow">REQUEST SPECS, SAMPLE OR QUOTE</p>
        <h2>Send your project brief.<br /><span>We will confirm the platform.</span></h2>
        <DualOemInquiryForm />
      </section>


      <section className="dualOemSection dualOemChecklist">
        <div>
          <p className="dualOemEyebrow">WHAT BUYERS SHOULD CONFIRM</p>
          <h2>Use a written checklist<br /><span>before bulk production.</span></h2>
          <p>Two-screen laptops combine notebook, display, mechanical and software decisions. A written sample checklist makes the final platform easier to reproduce and support.</p>
        </div>
        <ul>
          <li>Primary and secondary display size, resolution and touch behavior</li>
          <li>Windows extended-display, sleep, restart and driver behavior</li>
          <li>CPU, memory, storage, ports, wireless and power adapter</li>
          <li>Hinge operation, cooling, fan behavior and physical ergonomics</li>
          <li>Logo, boot logo, keyboard language, carton and retail packaging</li>
          <li>Sample approval, inspection, warranty and RMA workflow</li>
        </ul>
      </section>

      <section className="dualOemGuides">
        <p className="dualOemEyebrow">BUYER GUIDES</p>
        <h2>Plan the program before<br /><span>you request the quote.</span></h2>
        <div>
          <a href="/blog/choose-dual-screen-laptop-oem-manufacturer/"><b>OEM manufacturer guide</b><span>Compare display, hinge, cooling, software and branding questions. ↗</span></a>
          <a href="/blog/dual-screen-laptop-oem-sampling-checklist/"><b>12-point sampling checklist</b><span>Use a practical sign-off process before the bulk order. ↗</span></a>
          <a href="/blog/dual-screen-laptop-productivity-buyer-guide/"><b>Productivity buyer guide</b><span>Match the second screen layout to the target workflow. ↗</span></a>
        </div>
      </section>

      <section className="dualOemFaq">
        <p className="dualOemEyebrow">FAQ</p>
        <h2>Questions before<br /><span>you sample.</span></h2>
        <div>{faqs.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div>
      </section>

      <section id="quote" className="dualOemCta" data-track-event="whatsapp-dual-screen-oem-cta">
        <p>OEM / ODM · SAMPLE FROM 1 PC · FACTORY DIRECT</p>
        <h2>Ready to define your<br /><span>dual-screen platform?</span></h2>
        <a href={inquiry} target="_blank" rel="noreferrer">Request a Dual-Screen OEM Quote <b>↗</b></a>
      </section>
    </main>
    </>
  );
}
