export type MonitorProduct = {
  code: string;
  title: string;
  h1: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  detailCount: number;
  specs: [string, string][];
  faqs: [string, string][];
};

const commonSpecs: [string, string][] = [
  ["Display", "IPS LED panel, 1920 × 1200, 60Hz, 250 cd/m², 1000:1 contrast"],
  ["Response Time", "1ms listed"],
  ["Color", "sRGB / Rec.709 / BT.709 + Rec.2020 listed"],
  ["Speakers", "None listed"],
  ["Touch", "Not stated; confirm the final configuration"],
  ["Battery", "Not stated; confirm the final configuration"],
  ["OS Compatibility", "Not stated; USB-C laptop use is shown"],
  ["Customization", "Private mold / custom logo / packaging options depending on model"],
];

const commonFaqs: [string, string][] = [
  ["Which laptop sizes are supported?", "The multi-size platforms support selected 13.3, 14, 15.6 or 16-inch configurations. Confirm the exact size, bezel and hinge layout before production."],
  ["What is the native resolution?", "The listed native resolution is 1920 × 1200 with a 60Hz IPS panel."],
  ["Does it have built-in speakers?", "The product data lists no built-in speakers. External audio should be connected through the source laptop or another device."],
  ["Can I add my logo?", "Yes. The listings support OEM/private-label options such as custom logo, private mold and packaging, subject to the selected model."],
  ["What should I confirm before sampling?", "Confirm the exact display size, USB-C port layout, USB-A availability, touch/battery options, case finish and final packaging before production."],
];

export const monitorProducts: Record<string, MonitorProduct> = {
  "wb-mn-01": { code: "WB-MN-01", title: "Dual Monitor for Laptop OEM | 14–16\" USB-C Extender | Weiboer", h1: "Dual Monitor for Laptop (14–16\" IPS) — OEM / ODM Ready", eyebrow: "DUAL MONITOR FOR LAPTOP · 14 / 15.6 / 16-INCH", description: "WB-MN-01 attachable dual monitor for laptop & laptop monitor extender OEM: 14\", 15.6\" or 16\" 1920×1200 IPS screens with dual USB-C for B2B workstations.", highlights: ["14 / 15.6 / 16-inch options", "1920 × 1200 IPS", "60Hz · 250 cd/m²", "2 × USB-C"], detailCount: 8, specs: [["Available Sizes", "14 / 15.6 / 16 inches"], ["Ports", "2 × USB-C"], ["MOQ", "10 pieces"], ["Package", "46.5 × 34 × 12cm, gross 3.4kg"], ...commonSpecs], faqs: commonFaqs },
  "wb-mn-02": { code: "WB-MN-02", title: "Portable Monitor for Laptop OEM | 13.3–16\" Folding | Weiboer", h1: "Portable Monitor for Laptop (Stacked IPS) — OEM Ready", eyebrow: "PORTABLE MONITOR FOR LAPTOP · USB-C + USB 3.0", description: "WB-MN-02 portable monitor for laptop & multi-screen portable folding monitor OEM: 13.3\" to 16\" 1920×1200 IPS panels with USB-C + USB 3.0. 1-pc sample.", highlights: ["13.3 / 14 / 15.6 / 16-inch options", "1920 × 1200 IPS", "2 × USB-C + USB 3.0", "MOQ 1 piece"], detailCount: 12, specs: [["Available Sizes", "13.3 / 14 / 15.6 / 16 inches"], ["Ports", "2 × USB-C + USB 3.0; USB-A option varies"], ["MOQ", "1 piece"], ["Price Reference", "US$352 for 1-9 pieces; bulk tiers listed"], ["Package", "36 × 23.3 × 10cm, gross 5kg"], ...commonSpecs], faqs: commonFaqs },
  "wb-mn-03": { code: "WB-MN-03", title: "Triple Screen Extender for Laptop OEM | 14–16\" IPS | Weiboer", h1: "Triple Screen Extender for Laptop — OEM / ODM Ready", eyebrow: "SCREEN EXTENDER FOR LAPTOP · TRIPLE IPS DISPLAY", description: "WB-MN-03 triple screen extender for laptop OEM: clip-on 14\", 15.6\" & 16\" 1920×1200 IPS side monitors with custom logo & private mold for B2B brands.", highlights: ["14 / 15.6 / 16-inch options", "1920 × 1200 IPS", "60Hz · 250 cd/m²", "Custom logo"], detailCount: 8, specs: [["Available Sizes", "14 / 15.6 / 16 inches"], ["Ports", "2 × USB-C"], ["MOQ", "10 pieces listed in price block"], ["Package", "46.5 × 34 × 12cm, gross 3.4kg"], ["Customization", "Custom logo and private mold listed"], ...commonSpecs], faqs: commonFaqs },
  "wb-mn-04": { code: "WB-MN-04", title: "Portable Laptop Screen Extender OEM | 14–16\" USB-C | Weiboer", h1: "Portable Laptop Screen Extender — OEM / ODM Ready", eyebrow: "PORTABLE LAPTOP SCREEN EXTENDER · USB-C IPS", description: "WB-MN-04 portable laptop screen extender OEM for remote work, trading & gaming notebooks: 14\", 15.6\" or 16\" 1920×1200 USB-C IPS panels with custom branding.", highlights: ["14 / 15.6 / 16-inch options", "1920 × 1200 IPS", "2 × USB-C", "OEM logo"], detailCount: 8, specs: [["Available Sizes", "14 / 15.6 / 16 inches"], ["Ports", "2 × USB-C"], ["MOQ", "10 pieces"], ["Package", "46.5 × 34 × 12cm, gross 3.4kg"], ["Customization", "OEM logo and private mold listed"], ...commonSpecs], faqs: commonFaqs },
  "wb-mn-05": { code: "WB-MN-05", title: "13.3\" Portable Laptop Monitor OEM | Quad-Screen IPS | Weiboer", h1: "13.3-inch Quad-View Portable Laptop Monitor — OEM Ready", eyebrow: "13.3-INCH · FOLDING MULTI-PANEL · USB-C + USB 3.0", description: "WB-MN-05 13.3-inch folding multi-panel portable laptop monitor OEM: 1920×1200 IPS displays, USB-C + USB 3.0 hub, 1-pc sample MOQ & custom packaging.", highlights: ["13.3-inch IPS", "1920 × 1200", "USB-C + USB 3.0", "MOQ 1 piece"], detailCount: 11, specs: [["Size", "13.3 inches"], ["Ports", "2 × USB-C + USB 3.0; 4 × USB 3.0 listed in product data"], ["Brand", "Intehill listed in source data"], ["MOQ", "1 piece"], ["Price Reference", "US$352 for 1-9 pieces; bulk tiers listed"], ["Package", "36 × 23.3 × 10cm, gross 5kg"], ["Aspect Ratio", "16:10 / 16:9 values both appear; confirm final panel"], ...commonSpecs], faqs: commonFaqs },
  "wb-mn-06": { code: "WB-MN-06", title: "13.3\" Clip-On Monitor That Attaches to Laptop OEM | Weiboer", h1: "13.3-inch Attachable Laptop Dual Monitor — OEM / ODM Ready", eyebrow: "13.3-INCH · ATTACHABLE DUAL LAPTOP DISPLAY", description: "WB-MN-06 compact 13.3-inch portable monitor that attaches to a laptop lid: 1920×1200 IPS dual side screens, USB-C + USB 3.0 & private-label branding.", highlights: ["13.3-inch IPS", "1920 × 1200", "USB-C + USB 3.0", "OEM logo"], detailCount: 11, specs: [["Size", "13.3 inches"], ["Ports", "2 × USB-C + USB 3.0; USB-A options vary"], ["Brand", "Intehill listed in source data"], ["MOQ", "1 piece"], ["Price Reference", "US$352 for 1-9 pieces; bulk tiers listed"], ["Package", "36 × 23.3 × 10cm, gross 5kg"], ["Aspect Ratio", "16:10 / 16:9 values both appear; confirm final panel"], ...commonSpecs], faqs: commonFaqs },
};
