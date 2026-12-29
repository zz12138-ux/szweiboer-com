type ProductLike = {
  code: string;
  title: string;
  h1?: string;
  description: string;
  highlights?: string[];
  imagePath?: string;
};

type BreadcrumbItem = {
  name: string;
  path: string;
};

type ProductJsonLdOptions = {
  urlPath?: string;
  imagePath?: string;
  breadcrumbItems?: BreadcrumbItem[];
  includeProduct?: boolean;
};

type CatalogListItem = {
  code: string;
  name: string;
  path: string;
};

const origin = "https://www.szweiboer.com";

function buildOrganizationEntity() {
  return {
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: "Weiboer",
    legalName: "Shenzhen Weiboer Digital Co., Ltd.",
    url: `${origin}/`,
    logo: `${origin}/weiboer-logo.png`,
    description:
      "Shenzhen-based B2B OEM and ODM supplier of business laptops, gaming laptops, dual-screen laptops, mini PCs, Android tablets, projectors, portable monitors, smartphones, all-in-one PCs and rugged industrial handheld devices.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shenzhen",
      addressRegion: "Guangdong",
      addressCountry: "CN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "B2B OEM/ODM Sales",
        telephone: "+86-135-5635-1212",
        url: "https://api.whatsapp.com/send/?phone=8613556351212",
        availableLanguage: ["English", "Chinese"],
      },
    ],
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationEntity(),
      { "@type": "WebSite", "@id": `${origin}/#website`, name: "Weiboer", url: `${origin}/`, publisher: { "@id": `${origin}/#organization` } },
    ],
  };
}

function withSlash(path: string) {
  return path.endsWith("/") ? path : `${path}/`;
}

export function productJsonLd(product: ProductLike, category: string, slug: string, options: ProductJsonLdOptions = {}) {
  const urlPath = withSlash(options.urlPath || `/${category}/${slug}/`);
  const url = `${origin}${urlPath}`;
  const imagePath = options.imagePath || product.imagePath || `/${category}/${slug}/gallery/01-main.webp`;
  const breadcrumbItems = options.breadcrumbItems || [
    { name: "Home", path: "/" },
    { name: category.replaceAll("-", " "), path: `/${category}/` },
    { name: product.code, path: urlPath },
  ];
  const breadcrumb = { "@type": "BreadcrumbList", itemListElement: breadcrumbItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `${origin}${withSlash(item.path)}` })) };
  const productEntity = { "@type": "Product", "@id": `${url}#product`, name: product.h1 || product.title, sku: product.code, brand: { "@type": "Brand", name: "Weiboer" }, description: product.description, image: [`${origin}${imagePath}`], url, category, additionalProperty: (product.highlights || []).map((value) => ({ "@type": "PropertyValue", name: "Feature", value })) };
  return { "@context": "https://schema.org", "@graph": options.includeProduct === false ? [breadcrumb] : [productEntity, breadcrumb] };
}

export function productFaqJsonLd(product: ProductLike, category: string, slug: string, faqs: [string, string][], options: ProductJsonLdOptions = {}) {
  const productData = productJsonLd(product, category, slug, options);
  const faqEntity = {
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return { "@context": "https://schema.org", "@graph": [...productData["@graph"], faqEntity] };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function GlobalStructuredData() {
  const data = organizationJsonLd();
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ProductStructuredData({
  product,
  category,
  slug,
  faqs,
}: {
  product: ProductLike;
  category: string;
  slug: string;
  faqs?: [string, string][];
}) {
  const basePath = `${origin}/${category}/${slug}`;
  const url = `${basePath}/`;
  const imageUrl = product.imagePath ? `${origin}${product.imagePath}` : `${basePath}/gallery/01-main.webp`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Product",
      "@id": `${url}#product`,
      name: product.h1 || product.title,
      sku: product.code,
      brand: { "@type": "Brand", name: "Weiboer" },
      description: product.description,
      image: [imageUrl],
      url,
      category,
      additionalProperty: (product.highlights || []).map((value) => ({
        "@type": "PropertyValue",
        name: "Feature",
        value,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name: category.replaceAll("-", " "), item: `${origin}/${category}/` },
        { "@type": "ListItem", position: 3, name: product.code, item: url },
      ],
    },
  ];
  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  const data = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function categoryItemListJsonLd({
  name,
  description,
  urlPath,
  items,
  breadcrumbItems,
  faqs,
}: {
  name: string;
  description: string;
  urlPath: string;
  items: CatalogListItem[];
  breadcrumbItems?: BreadcrumbItem[];
  faqs?: [string, string][];
}) {
  const normalizedUrlPath = withSlash(urlPath);
  const url = `${origin}${normalizedUrlPath}`;
  const crumbs = breadcrumbItems || [
    { name: "Home", path: "/" },
    { name, path: normalizedUrlPath },
  ];
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      name,
      description,
      url,
      isPartOf: { "@id": `${origin}/#website` },
      about: { "@id": `${origin}/#organization` },
      mainEntity: { "@id": `${url}#itemlist` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#itemlist`,
      name: `${name} Catalog`,
      numberOfItems: items.length,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${item.code} — ${item.name}`,
        url: `${origin}${withSlash(item.path)}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${origin}${withSlash(crumb.path)}`,
      })),
    },
  ];
  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function BreadcrumbStructuredData({ items }: { items: BreadcrumbItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${origin}${withSlash(item.path)}`,
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
