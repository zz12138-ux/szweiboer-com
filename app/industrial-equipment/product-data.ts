export type IndustrialProduct = {
  slug: string;
  code: string;
  name: string;
  segment: string;
  summary: string;
  highlights: string[];
  specs: [string, string][];
  detailCount: number;
  note: string;
};

export const industrialProducts: IndustrialProduct[] = [
  {
    slug: "ks-20", code: "KS-20", name: "KS-20 Rugged Smartphone", segment: "RUGGED PHONE",
    summary: "A 6.8-inch rugged smartphone family offered with separate 4G and 5G configurations. Confirm the exact processor, camera and software configuration for the selected batch.",
    highlights: ["6.8-inch display", "4G / 5G variants", "9600mAh option", "NFC support"],
    specs: [["Display", "6.8 inch, 2048 x 1020"], ["Processor", "4G and 5G variants available; confirm exact chipset per order"], ["Memory", "6GB RAM + 128GB storage"], ["System", "Android 12 / 13 varies by version"], ["Battery", "9600mAh and 66W charging option"], ["Protection", "IP68 rated design; request model-specific test documentation"], ["Camera", "Varies by sub-version; confirm exact camera module on sample"]],
    detailCount: 8, note: "KS-20 is offered in multiple 4G and 5G sub-versions. Confirm the exact chipset, camera module, firmware and OEM branding on the approved sample before bulk production.",
  },
  {
    slug: "kp-68", code: "KP-68", name: "KP-68 Rugged Mobile Computer", segment: "RUGGED HANDHELD",
    summary: "A 6.5-inch rugged mobile computer platform with barcode scanner, NFC and selectable memory configurations for field and inventory workflows.",
    highlights: ["6.5-inch display", "2D scanner option", "NFC support", "5500mAh battery"],
    specs: [["Display", "6.5 inch, 720 x 1600"], ["Processor", "MT6877 / 7863 variants available; confirm selected chipset"], ["Memory", "4GB / 6GB / 8GB RAM options"], ["Storage", "64GB / 128GB / 256GB options"], ["System", "Android 13 / 14 options; confirm version"], ["Battery", "5500mAh with 66W fast charging option"], ["Scanner", "CM60 2D scan engine option; verify selected scanner module"]],
    detailCount: 5, note: "Confirm the exact scanner engine, memory/storage tier, OS build and custom housing or boot branding on your pre-production sample.",
  },
  {
    slug: "kp-58", code: "KP-58", name: "KP-58 Rugged Handheld", segment: "RUGGED HANDHELD",
    summary: "A compact 5.5-inch rugged Android handheld featuring optional charging dock support, physical side controls and rear NFC.",
    highlights: ["5.5-inch display", "Android 14", "Charging dock option", "NFC support"],
    specs: [["Display", "5.5 inch"], ["System", "Android 14"], ["Network", "4G / 5G versions available; confirm target bands"], ["Battery", "5000mAh option; confirm final cell spec"], ["Scanner", "2D barcode scan engine option; confirm selected module"], ["Processor / memory", "Confirm target chipset and RAM/ROM tier on quotation"]],
    detailCount: 7, note: "Charging dock accessories, cellular band support and barcode scanner modules vary by configuration and should be confirmed on your quotation.",
  },
  {
    slug: "kp-26", code: "KP-26", name: "KP-26 Industrial Handheld", segment: "INDUSTRIAL PDA",
    summary: "A 6.2-inch industrial handheld PDA with dedicated physical scan triggers for warehouse, retail and logistics workflows.",
    highlights: ["6.2-inch IPS display", "2D scanner option", "Android 12", "Physical scan key"],
    specs: [["Display", "6.2-inch IPS, 720 x 1520"], ["System", "Android 12"], ["Processor", "MT6762 (4G) / MT6877 (5G) options; confirm before order"], ["Memory", "4GB / 6GB RAM options"], ["Storage", "64GB / 128GB / 256GB options"], ["Scanner", "CM60 2D scan engine option; confirm module"], ["Protection", "IP67 rated design; request test documentation if required"]],
    detailCount: 9, note: "Processor and cellular radio depend on whether 4G or 5G is selected. Confirm exact BOM and scan engine part number against an approved sample.",
  },
  {
    slug: "kp-36", code: "KP-36", name: "KP-36 Keypad Industrial PDA", segment: "KEYPAD PDA",
    summary: "A physical-keypad industrial Android PDA built for high-frequency warehouse scanning, cold-chain glove operation and delivery workflows.",
    highlights: ["Physical keypad", "Android 14", "4G LTE", "Removable 5000mAh battery"],
    specs: [["System", "Android 14"], ["Network", "4G LTE; confirm regional bands"], ["Battery", "Removable 5000mAh battery"], ["Scanner", "Configurable 1D/2D barcode scan engine options"], ["Processor", "MediaTek octa-core platform; confirm exact SoC on quote"], ["Display / memory", "Confirm display size and RAM/ROM tier before sampling"]],
    detailCount: 8, note: "Scanner modules, memory tiers and optional charging cradle accessories vary by SKU; confirm whether a desktop cradle is included in your quotation.",
  },
  {
    slug: "kp-18", code: "KP-18", name: "KP-18 Rugged Mobile Computer", segment: "MOBILE COMPUTER",
    summary: "An Android 12 rugged handheld mobile computer for field service, route delivery, barcode capture and NFC asset tracking.",
    highlights: ["Android 12", "4G LTE / 5G options", "NFC support", "Handheld PDA format"],
    specs: [["System", "Android 12"], ["Network", "4G LTE and 5G variants available; confirm regional bands"], ["NFC / scanner", "Integrated NFC and 2D barcode scanner options; confirm module part number"], ["Processor / memory", "Confirm target chipset and RAM/ROM configuration on quotation"], ["Battery / protection", "Confirm battery capacity and ingress protection rating on sample"]],
    detailCount: 10, note: "For pilot evaluation, share your target carrier bands, Android app requirements and barcode/NFC tag types so we can match the exact scanner engine and radio SKU.",
  },
  {
    slug: "ks-10", code: "KS-10", name: "KS-10 Rugged Smartphone", segment: "RUGGED PHONE",
    summary: "A 6.8-inch rugged smartphone family offered in separate 4G and 5G configurations, with battery capacity varying by version.",
    highlights: ["6.8-inch display", "4G / 5G variants", "NFC support", "Up to 9600mAh (4G)"],
    specs: [["Display", "6.8 inch, 2048 x 1020"], ["Processor", "5G MT6877 / 4G MT6789; confirm final version"], ["Memory", "6GB RAM + 128GB storage"], ["System", "Android 13 (5G) / Android 12 (4G)"], ["Battery", "6200mAh (5G) / 9600mAh (4G), 66W fast charging"], ["Protection", "IP68 rated design; request model-specific test documentation"], ["Camera", "Varies by 4G/5G version; confirm exact camera spec on sample"]],
    detailCount: 8, note: "4G and 5G versions use different SoCs and battery capacities (9600mAh on 4G vs 6200mAh on 5G). Confirm the exact version, regional bands and branding on your sample.",
  },
];

export const industrialProductBySlug: Record<string, IndustrialProduct> = Object.fromEntries(
  industrialProducts.map((product) => [product.slug, product]),
);
export const industrialProductSlugs = industrialProducts.map((product) => product.slug);
export const industrialCommonImages = [1, 2, 3, 4].map((number) => `/assets/images/industrial-equipment/common-${String(number).padStart(2, "0")}.webp`);

export function getIndustrialProductFaqs(product: IndustrialProduct): [string, string][] {
  const specSummary = product.specs.map(([label, value]) => `${label}: ${value}`).join("; ");
  return [
    [
      `What are the listed hardware specifications for ${product.code}?`,
      `${product.name} (${product.segment.toLowerCase()}) lists ${specSummary}.`,
    ],
    [
      `What configuration details should buyers confirm before sampling ${product.code}?`,
      product.note,
    ],
    [
      `Does Weiboer support OEM branding and custom configuration on ${product.code}?`,
      `Yes. Logo printing, boot-screen branding, packaging customization and target hardware configuration are confirmed on the quotation and pre-production sample for ${product.code}.`,
    ],
    [
      `How are minimum order quantity and lead time confirmed for ${product.code}?`,
      `MOQ and delivery lead time depend on the selected cellular band, barcode scanner module, memory tier and customization scope, and are confirmed in writing on your quotation.`,
    ],
  ];
}
