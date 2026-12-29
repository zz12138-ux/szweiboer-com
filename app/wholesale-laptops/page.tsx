import BlogShell from "../blog/BlogShell";
import { JsonLd } from "../components/StructuredData";
import "../blog/blog-shell.css";
import "./wholesale.css";

const title = "Wholesale Laptops for Resellers & Distributors | Weiboer";
const description =
  "Wholesale laptops for resellers and distributors: compare business laptop computers, request 1-pc samples, volume pricing, keyboard layouts and OEM packaging.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/wholesale-laptops/" },
  openGraph: { title, description, url: "/wholesale-laptops/" },
};

const whatsapp = "https://api.whatsapp.com/send/?phone=8613556351212&text=";

const sampleMessage = [
  "Hello Weiboer, I would like to request a wholesale laptop sample.",
  "Model (NUC GR180 / GX50 / please recommend):",
  "CPU, RAM, SSD and operating system:",
  "Sample quantity:",
  "Destination country and postal code:",
  "Please confirm the sample price, shipping cost and dispatch date.",
].join("\n");

const bulkMessage = [
  "Hello Weiboer, please quote a bulk laptop order for resale.",
  "Model and configuration (CPU, RAM, SSD and operating system):",
  "Quantity per configuration or volume tiers:",
  "Keyboard language, logo and packaging requirements:",
  "Destination and delivery target:",
  "Please confirm unit prices by quantity, bulk MOQ, production lead time, shipping terms and written warranty coverage.",
].join("\n");

const sampleHref = `${whatsapp}${encodeURIComponent(sampleMessage)}`;
const bulkHref = `${whatsapp}${encodeURIComponent(bulkMessage)}`;

const faqs: Array<[string, string]> = [
  [
    "Can I request a sample before a bulk order?",
    "Yes — you can order a sample first to evaluate build quality, ports, keyboard layout and operating-system behavior before placing a volume order. Sample price, shipping cost and dispatch date are quoted separately from bulk orders and confirmed in writing for your selected configuration and destination.",
  ],
  [
    "What information do you need for a volume quote?",
    "Send the model, CPU/RAM/SSD/OS configuration, quantity tiers (for example 50 and 200 units as quote examples, not order minimums), keyboard language, logo or packaging requirements, destination and whether freight should be included. Unit prices, bulk MOQ and production lead time are confirmed in the written quotation according to model, quantity and customization scope.",
  ],
  [
    "What should I confirm before approving a bulk order?",
    "Confirm the signed-off sample specification, regional power adapter and plug type, logo and carton artwork proofs, production lead time, shipping terms and written warranty coverage before releasing mass production. Any term that varies across configurations is finalized in writing on your quotation.",
  ],
];

const wholesaleJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.szweiboer.com/wholesale-laptops/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.szweiboer.com/" },
        { "@type": "ListItem", position: 2, name: "Wholesale Laptops", item: "https://www.szweiboer.com/wholesale-laptops/" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.szweiboer.com/wholesale-laptops/#faq",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function Wholesale() {
  return (
    <BlogShell>
      <JsonLd data={wholesaleJsonLd} />
      <main className="wbBulk">
        <header className="wbHero">
          <div>
            <strong>WEIBOER / BUSINESS COMPUTING</strong>
            <h1>Wholesale laptops for resellers</h1>
            <p>
              Compare two 15.6-inch platforms for distributor stock, corporate fleets and private-label resale. Start with a sample evaluation or send your configuration and volume tiers for a written bulk quotation.
            </p>
            <div className="wbHeroActions">
              <a
                className="wbBtnPrimary"
                href={sampleHref}
                target="_blank"
                rel="noreferrer"
                data-track-event="whatsapp-wholesale-sample"
              >
                Request a Sample ↗
              </a>
              <a
                className="wbBtnSecondary"
                href={bulkHref}
                target="_blank"
                rel="noreferrer"
                data-track-event="whatsapp-wholesale-bulk"
              >
                Get Bulk Pricing ↗
              </a>
              <a className="wbAnchorLink" href="#compare">
                Compare models ↓
              </a>
            </div>
          </div>
          <img
            src="/laptops/wb-lt-02/gallery/01-hero.webp"
            alt="NUC GR180 15.6-inch wholesale business laptop"
            width="900"
            height="900"
          />
        </header>

        <section id="compare">
          <strong>01 / CHOOSE A MODEL</strong>
          <h2>Which 15.6-inch model fits your customers?</h2>
          <p className="wbSectionIntro">
            Review how the two platforms differ by target deployment, listed processor options and pre-order verification points. Confirm current availability and exact hardware options on each product page before sampling.
          </p>

          <div className="wbTableWrap">
            <table className="wbCompareTable">
              <thead>
                <tr>
                  <th scope="col">Comparison item</th>
                  <th scope="col">NUC GR180 (15.6&quot; IPS FHD)</th>
                  <th scope="col">GX50 (15.6&quot; IPS FHD)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Typical use</th>
                  <td data-label="NUC GR180">
                    Office fleet rollouts, distributor inventory and everyday business or education resale batches.
                  </td>
                  <td data-label="GX50">
                    Projects specifying an Intel Core i9 H/HK processor and built-in wired gigabit RJ45 networking.
                  </td>
                </tr>
                <tr>
                  <th scope="row">CPU options</th>
                  <td data-label="NUC GR180">
                    Intel Core i5-1235U or Core i7-13620H (listed on product page; confirm current stock option).
                  </td>
                  <td data-label="GX50">
                    Intel Core i9-11900H or Core i9-12900HK (listed on product page; confirm current stock option).
                  </td>
                </tr>
                <tr>
                  <th scope="row">Listed memory, storage &amp; I/O</th>
                  <td data-label="NUC GR180">
                    DDR4 8–64 GB (2 SO-DIMM) · M.2 SSD 128 GB–4 TB (2 slots) · Wi-Fi 6 + BT 5.3 · USB-C ×2, USB-A ×4, HDMI, RJ45 · 19 V / 90 W adapter.
                  </td>
                  <td data-label="GX50">
                    DDR4 8–64 GB · M.2 SSD 128 GB–2 TB · Dual-band Wi-Fi 5 · Gigabit RJ45, full-function Type-C, USB 3.0, USB 2.0 ×2, HDMI.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Configuration to confirm</th>
                  <td data-label="NUC GR180">
                    Exact CPU, RAM/SSD capacity, OS (Windows 10/11 or Linux), keyboard language, regional power plug, branding/packaging MOQ, lead time and written warranty.
                  </td>
                  <td data-label="GX50">
                    Exact CPU, graphics specification, RAM/SSD capacity, OS, adapter rating and regional plug, keyboard language, branding/packaging MOQ, lead time and written warranty.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Product details</th>
                  <td data-label="NUC GR180">
                    <a href="/laptops/wb-lt-02/">View GR180 specifications ↗</a>
                  </td>
                  <td data-label="GX50">
                    <a href="/laptops/wb-lt-03/">View GX50 specifications ↗</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="wbTermNote">
            Both individual product pages list 1-piece sample orders, 100-piece standard bulk tiers and 7–15 day lead times depending on configuration; final minimums, custom branding schedules and warranty terms are confirmed per model, quantity and customization scope in the written quotation.
          </p>
        </section>

        <section>
          <strong>02 / REQUEST COMPARABLE PRICES</strong>
          <h2>Separate the sample from the bulk order</h2>
          <p>
            Ask for sample cost, freight and dispatch timing first so your team can test the physical unit. When requesting volume pricing, include the fields below so every option is quoted on the same baseline:
          </p>
          <ul className="wbQuoteChecklist">
            <li>
              <b>Model:</b> NUC GR180, GX50 or your target use case if you want a recommendation.
            </li>
            <li>
              <b>Configuration:</b> Exact CPU, RAM, SSD capacity and operating system (Windows 10/11 or Linux).
            </li>
            <li>
              <b>Quantity:</b> Units per configuration or comparison tiers (for example 50 and 200 units as quote examples, not order minimums).
            </li>
            <li>
              <b>Keyboard language:</b> Target regional layout (such as US English, Spanish, French, German, Arabic or Russian).
            </li>
            <li>
              <b>Branding &amp; packaging:</b> Lid logo, boot screen, BIOS strings, user manual and retail carton requirements.
            </li>
            <li>
              <b>Destination:</b> Delivery country, postal code and target arrival schedule.
            </li>
            <li>
              <b>Freight preference:</b> State whether you want shipping included to your destination or factory-gate pricing.
            </li>
          </ul>
          <div className="wbInlineCtas">
            <a
              className="wbBtnPrimary"
              href={sampleHref}
              target="_blank"
              rel="noreferrer"
              data-track-event="whatsapp-wholesale-sample-mid"
            >
              Request a Sample on WhatsApp ↗
            </a>
            <a
              className="wbBtnSecondary"
              href={bulkHref}
              target="_blank"
              rel="noreferrer"
              data-track-event="whatsapp-wholesale-bulk-mid"
            >
              Get Bulk Pricing on WhatsApp ↗
            </a>
          </div>
          <p className="wbGuideLinks">
            <a href="/blog/weiboer-laptop-oem-supplier-quote-checklist/">
              See the laptop OEM quote checklist ↗
            </a>
            {" · "}
            <a href="/laptops/">Explore all laptop models ↗</a>
          </p>
        </section>

        <section>
          <strong>03 / BUYER QUESTIONS</strong>
          <h2>Before you order</h2>
          <div className="wbFaqList">
            {faqs.map(([question, answer]) => (
              <article className="wbFaqItem" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </BlogShell>
  );
}
