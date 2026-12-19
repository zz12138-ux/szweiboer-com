import BlogShell from "../blog/BlogShell";
import "../blog/blog-shell.css";
import "./wholesale.css";

const title = "Wholesale Laptops for Resellers & Distributors | Weiboer";
const description = "Compare business laptops for resale. Ask Weiboer for sample terms, volume pricing, keyboard layouts and private-label packaging for your market.";
export const metadata = {title, description, alternates:{canonical:"/wholesale-laptops/"},openGraph:{title,description,url:"/wholesale-laptops/"}};
export default function Wholesale(){
  return <BlogShell><main className="wbBulk">
    <header><div><strong>WEIBOER / BUSINESS COMPUTING</strong>
      <h1>Wholesale laptops for resellers</h1>
      <p>Compare two 15.6-inch models for your next order. Tell us how many units you need per configuration and where they will ship.</p>
      <a href="#compare">Compare models ↓</a></div>
      <img src="/laptops/wb-lt-02/gallery/01-hero.webp" alt="NUC GR180 business laptop" />
    </header>
    <section id="compare"><strong>01 / CHOOSE A MODEL</strong><h2>Which model fits your customers?</h2>
      <div className="wbPair"><article><h3>NUC GR180</h3><p>For office fleets, compare Core i5 and i7 configurations with the same memory and SSD. Ask about Wi-Fi 6 and fingerprint sign-in for your sample.</p><a href="/laptops/wb-lt-02/">View GR180 specifications ↗</a></article>
      <article><h3>GX50</h3><p>For buyers specifying a Core i9 processor and wired networking, check the RJ45 port, memory and power adapter against your deployment requirements.</p><a href="/laptops/wb-lt-03/">View GX50 specifications ↗</a></article></div>
    </section>
    <section><strong>02 / REQUEST COMPARABLE PRICES</strong><h2>Separate the sample from the bulk order</h2>
      <p>Ask for sample cost and timing first. For volume pricing, list the quantity per model, RAM, SSD, operating system, keyboard language and destination. Specify whether you need freight included.</p>
      <p>For a private label, tell us which items need branding, from the lid and boot screen to the carton. Ask us to confirm the minimum order and production schedule for each option before approving your sample.</p>
      <a href="/laptops/">Explore all laptop models ↗</a>
    </section>
    <section><strong>03 / BUYER QUESTIONS</strong><h2>Before you order</h2>
    <h3>Can I compare different quantities?</h3><p>Yes. Include the quantities you want quoted for the same configuration, for example 50 and 200 units. These are examples, not order minimums.</p>
    <h3>What should the quote cover?</h3><p>Ask for the sample terms, minimum quantity for the exact configuration, production lead time, shipping terms and written warranty coverage for your market.</p>
    <h3>Does a sample guarantee the same bulk price?</h3><p>Sample and production terms are quoted separately. Confirm the approved specification, branding, packaging and delivery terms in writing.</p></section>
  </main></BlogShell>
}
