import CatalogQuote from "../../components/CatalogQuote";
import { notFound } from "next/navigation";
import Link from "next/link";
import "../blog.css";
import "../blog-shell.css";
import BlogShell from "../BlogShell";
import { blogPosts } from "../blog-data";

export function generateStaticParams() { return Object.keys(blogPosts).map((slug) => ({ slug })); }

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts[slug];
  if (!post) notFound();
  const table = post.comparison;
  const dualScreenSlugs = ["dual-screen-laptop-vs-portable-monitor", "dual-screen-laptop-productivity-buyer-guide", "choose-dual-screen-laptop-oem-manufacturer", "dual-screen-laptop-oem-sampling-checklist", "dual-16-inch-vs-16-plus-14-dual-screen-laptop", "dual-screen-laptop-display-modes-oem-testing", "dual-screen-laptop-oem-quote-configuration-sheet", "dual-screen-laptop-battery-thermal-oem-guide", "dual-screen-laptop-hinge-durability-oem-guide", "dual-screen-laptop-panel-color-calibration-oem-guide", "dual-screen-laptop-virtual-keyboard-input-oem-guide", "dual-screen-laptop-stylus-digitizer-oem-guide", "dual-screen-laptop-window-management-utility-oem-guide", "dual-screen-laptop-ports-display-expansion-oem-guide", "dual-screen-laptop-bios-ec-firmware-oem-guide", "dual-screen-laptop-packaging-drop-test-oem-guide", "dual-screen-laptop-wifi-antenna-emi-shielding-oem-guide", "dual-screen-laptop-audio-microphone-array-oem-guide", "dual-screen-laptop-touchscreen-bonding-durability-oem-guide", "dual-screen-laptop-power-delivery-charging-oem-guide", "dual-screen-laptop-chassis-cnc-anodizing-oem-guide", "dual-screen-laptop-factory-qc-burn-in-testing-oem-guide"];
  const relatedLinks = dualScreenSlugs.includes(slug) ? [
    ["Dual-Screen Laptop OEM Manufacturer", "/dual-screen-laptop-oem/"],
    ["Dual-Screen Laptop OEM Guide", "/blog/choose-dual-screen-laptop-oem-manufacturer/"],
    ["Dual-Screen Productivity Guide", "/blog/dual-screen-laptop-productivity-buyer-guide/"],
    ["Dual-Screen Laptop vs Portable Monitor", "/blog/dual-screen-laptop-vs-portable-monitor/"],
    ["Dual-Screen Sampling Checklist", "/blog/dual-screen-laptop-oem-sampling-checklist/"],
    ["FD14 Foldable Dual 14.1-inch Platform", "/laptops/dual-screen/fd14/"],
    ["FD16 Dual-Screen Platform", "/laptops/dual-screen/wb-lt-09/"],
    ["DS16 Dual-Screen Platform", "/laptops/dual-screen/wb-lt-10/"],
  ] : [];
  const purchase: Record<string, string[]> = {
  "n100-vs-ryzen-mini-pc-office": [
    "Compare N5 and EXR1 options",
    "/mini-pcs/",
    "Ask for two office configurations with the same RAM and SSD."
  ],
  "choose-android-tablet-supplier": [
    "Compare Android tablet models",
    "/tablets/",
    "Specify screen size, Android version and whether your sample needs cellular service."
  ],
  "choose-dual-screen-laptop-oem-manufacturer": [
    "Request dual-screen OEM terms",
    "/dual-screen-laptop-oem/#inquiry-form",
    "Send your preferred screen arrangement, keyboard layout and branding requirements."
  ],
  "dual-screen-laptop-oem-sampling-checklist": [
    "Ask for a dual-screen sample",
    "/dual-screen-laptop-oem/#inquiry-form",
    "List the display modes and accessories you need to verify before ordering."
  ],
  "dual-screen-laptop-oem-quote-configuration-sheet": [
    "Submit your configuration",
    "/dual-screen-laptop-oem/#inquiry-form",
    "Include your panel choice, CPU, RAM, storage, quantity and destination in your request."
  ],
  "weiboer-laptop-oem-supplier-quote-checklist": [
    "Compare wholesale laptops",
    "/wholesale-laptops/",
    "Request itemized pricing for each configuration and quantity, including any branded packaging."
  ],
  "mini-pc-oem-supplier-deployment-checklist": [
    "Select a mini PC for your rollout",
    "/mini-pcs/",
    "List the displays, network ports, mounting requirements and installation volume."
  ],
  "mini-pc-picks-by-use-case": [
    "Review the N5 for office use",
    "/mini-pcs/wb-mc-02/",
    "For dual LAN projects, confirm the port layout and request a sample for your network."
  ],
  "mini-pc-ram-storage-upgrade-guide": [
    "Compare mini PC configurations",
    "/mini-pcs/",
    "Ask which memory and storage options are factory fitted and which can be changed later."
  ],
  "dual-16-inch-vs-16-plus-14-dual-screen-laptop": [
    "Request an FD16 and DS16 comparison",
    "/dual-screen-laptop-oem/#inquiry-form",
    "Request matching CPU and storage options where available to isolate the cost of the display choice."
  ]
};
  const offer = purchase[slug];
  const currentBlogPath = `/blog/${slug}/`;
  const navigationLinks = [...relatedLinks, ...post.links].filter(([label, href], index, links) => href !== currentBlogPath && links.findIndex(([, candidate]) => candidate === href) === index);
  const jsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "Article", headline: post.title, description: post.description, datePublished: post.published, dateModified: post.updated, author: { "@type": "Organization", name: "Weiboer" }, publisher: { "@type": "Organization", name: "Shenzhen Weiboer Digital Co., Ltd.", logo: { "@type": "ImageObject", url: "https://www.szweiboer.com/weiboer-logo.png" } }, mainEntityOfPage: `https://www.szweiboer.com/blog/${post.slug}/` }, { "@type": "FAQPage", mainEntity: post.faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }] };
  return <BlogShell><main className="blogPage"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><article className="blogArticle"><header className="blogArticleHeader"><p className="blogEyebrow">WEIBOER / B2B BUYER GUIDE</p><h1>{post.title}</h1><p className="blogArticleLead">{post.intro}</p><p className="blogArticleDate">Published {post.published} · Updated {post.updated}</p></header>
    {table && <div className="guideCompare">
      <table><caption>{table.caption}</caption>
        <thead><tr>{table.columns.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>{table.rows.map(([name,spec,value,url]) => <tr key={url}>
          <th scope="row"><a href={url}>{name}</a></th><td>{spec}</td><td>{value}</td>
        </tr>)}</tbody>
      </table>
      <a href={table.href}>{table.link} ↗</a>
    </div>}
    {post.sections.map((section) => <section className="blogArticleSection" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}      <section className="blogInternalLinks"><h2>Related resources</h2><ul>{post.links.map(([label, href]) => <li key={href}><Link href={href}>{label} ↗</Link></li>)}</ul></section><section className="blogFaq"><h2>Frequently asked questions</h2>{post.faq.map(([question, answer]) => <article className="blogFaqItem" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</section>{table ? <section className="guideInquiry"><h2>Planning a bulk order?</h2><p>{table.prompt}</p><CatalogQuote guide={{category:table.category,action:table.action}} /></section> : <section className="blogCta"><h2>{offer ? "Plan your purchase" : "Need a platform shortlist?"}</h2><p>{offer?.[2] ?? "Tell Weiboer your target market, volume and configuration. We will confirm suitable OEM/ODM options."}</p><a href={offer?.[1] ?? "/#quote"}>{offer?.[0] ?? "Request a quotation"} ↗</a></section>}<section className="blogSources"><h2>Sources and further reading</h2><ul>{post.sources.map(([label, url]) => <li key={url}><a href={url} rel="noreferrer">{label}</a></li>)}</ul></section><nav className="categorySeoLinks"><Link href="/blog">← Back to buyer guides</Link>{navigationLinks.map(([label, href]) => <Link key={href} href={href}>{label} ↗</Link>)}</nav></article></main></BlogShell>;
}
