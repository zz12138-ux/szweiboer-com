import { categoryItemListJsonLd, JsonLd } from "./components/StructuredData";

type CategoryKey =
  | "laptops"
  | "gaming"
  | "mini-pcs"
  | "tablets"
  | "projectors"
  | "portable-monitors"
  | "phones"
  | "all-in-one-pcs"
  | "industrial";

type CategoryItemInput = {
  code: string;
  name: string;
  path: string;
};

type CategoryEntry = {
  name: string;
  urlPath: string;
  label: string;
  heading: string;
  body: string;
  checklist: string[];
  faqs: Array<[string, string]>;
  links: Array<[string, string]>;
};

const content: Record<CategoryKey, CategoryEntry> = {
  laptops: {
    name: "OEM & Private Label Laptops",
    urlPath: "/laptops/",
    label: "OEM LAPTOP MANUFACTURER · PRIVATE LABEL LAPTOPS",
    heading: "Private label laptops and business laptop computers matched to B2B workloads.",
    body: "As a Shenzhen OEM laptop manufacturer, Weiboer supplies private label laptops, business laptop computers and enterprise laptops spanning Intel Core i9 corporate notebooks (GX50), Core i5/i7 laptop computers for business fleets (NUC GR180), dual screen laptop / dual display notebook builds (DS15, FD16, DS16) and compact 10-to-11.6-inch Yoga 2-in-1 business notebook laptop models (YG11, P10, TX11). Sample orders start from 1 unit on most models, with body logo, BIOS boot screen, regional keyboard printing and retail packaging confirmed before bulk manufacturing.",
    checklist: [
      "CPU tier, DDR4/DDR5 slots and M.2 SSD layout",
      "Regional keyboard printing, BIOS boot logo and OS image",
      "Sample MOQ, bulk price tiers and production lead time",
      "Adapter plug standard, retail box artwork and manual language",
    ],
    faqs: [
      [
        "Which Weiboer laptop platforms fit corporate office vs education or mobile productivity?",
        "GX50 (Core i9 with RJ45) and NUC GR180 (Core i5-1235U / i7-13620H) fit corporate and reseller office fleets; DS15, FD16 and DS16 serve dual-screen productivity; YG11, YG10, P10 and S15 target compact education and student programs.",
      ],
      [
        "What is the typical sample MOQ and lead time for OEM laptops?",
        "Most laptop platforms support 1-piece sample evaluation (selected entry models list 2–5 pieces). Standard unbranded builds typically ship in about 7–15 days, while custom keyboard layouts, logos and bulk schedules are confirmed on quotation.",
      ],
      [
        "What OEM customizations can be verified on a pre-production laptop sample?",
        "Buyers can verify laser or silk-screen chassis logos, custom BIOS startup logos, regional keyboard language printing, RAM/SSD/OS configuration and custom retail packaging.",
      ],
    ],
    links: [
      ["GX50 Core i9 Business Laptop", "/laptops/wb-lt-03/"],
      ["DS15 15.6\" + 7\" Dual-Screen", "/laptops/wb-lt-04/"],
      ["NUC GR180 Core i5/i7 Laptop", "/laptops/wb-lt-02/"],
      ["Dual-Screen Laptop OEM", "/dual-screen-laptop-oem/"],
      ["Gaming Laptops", "/gaming-laptops/"],
      ["Laptop OEM Quote Checklist", "/blog/weiboer-laptop-oem-supplier-quote-checklist/"],
    ],
  },
  gaming: {
    name: "OEM Gaming Laptops",
    urlPath: "/gaming-laptops/",
    label: "GAMING LAPTOP OEM",
    heading: "Choose an RTX platform and verify TGP before locking your sample.",
    body: "Weiboer OEM gaming laptops cover RTX 3060, RTX 4050/4060 and RTX 5060/5070/5070 Ti/5090 platforms across 16-inch, 17.3-inch and 18-inch high-refresh displays—led by Colorful G16 Pro, BYD16, Colorful X16, AH16 and Colorful X18 MAX. Always compare GPU TGP wattage, panel resolution/refresh rate, cooling layout and adapter rating on an approved sample before bulk production.",
    checklist: [
      "Exact GPU model, VRAM and sustained TGP power budget",
      "Panel resolution (FHD / 2K / 2.5K / 4K) and refresh rate (144Hz–300Hz)",
      "Cooling architecture, MUX / direct-GPU mode and power adapter wattage",
      "Per-key or zone RGB keyboard language, boot logo and retail box",
    ],
    faqs: [
      [
        "Which RTX gaming laptop tiers are available in Weiboer's catalog?",
        "Entry and mid-tier reseller builds include JZ58 (RTX 3060), NH60 (RTX 4050), AH16 (RTX 4060) and BYD16 (RTX 5060), while high-end platforms include Colorful X16 (RTX 5070), Colorful G16 Pro (RTX 5070 Ti / 5090) and 18-inch Colorful X18 MAX (RTX 5090).",
      ],
      [
        "Why should B2B buyers confirm GPU TGP in addition to the GPU name?",
        "Two laptops with the same RTX GPU chip can perform very differently depending on thermal design and TGP power limits (such as 115W vs 140W vs 175W). Confirm the exact TGP and power brick rating on your quotation.",
      ],
      [
        "Can gaming laptops be ordered as 1-unit evaluation samples?",
        "Yes. Gaming laptop platforms list 1-piece sample availability so brands and system integrators can benchmark thermals, display panels and BIOS settings before volume orders.",
      ],
    ],
    links: [
      ["Colorful G16 Pro (RTX 5070 Ti / 5090)", "/laptops/wb-lt-06/"],
      ["BYD16 (RTX 5060)", "/laptops/wb-lt-08/"],
      ["Colorful X16 (RTX 5070)", "/laptops/wb-lt-07/"],
      ["AH16 (RTX 4060)", "/laptops/ah16/"],
      ["Colorful X18 MAX (18\" RTX 5090)", "/laptops/wb-lt-05/"],
      ["GPU TGP Buyer Guide", "/blog/gaming-laptop-gpu-tgp-guide/"],
    ],
  },
  "mini-pcs": {
    name: "Mini PC OEM & Mini PC Wholesale",
    urlPath: "/mini-pcs/",
    label: "MINI PC SUPPLIER · MINI PC OEM & WHOLESALE",
    heading: "Mini PC wholesale, Ryzen office workstations and fanless computer platforms.",
    body: "As a B2B mini PC supplier for mini PC OEM and mini PC wholesale programs, Weiboer covers five deployment profiles: AMD Ryzen DDR5 office workstations (EXR1), discrete RTX 4060 Ti / 5070 compact gaming systems (Mini Desktop), Intel N95/N100/N150 commercial desktops (N1, N5) and fanless computer / mini PC fanless / fanless desktop computer controllers with dual 2.5G LAN and 6× RS232 COM ports (MK800 small embedded computer & fanless micro PC). Compare RAM slot layout, M.2 2242 vs 2280 bays and BIOS auto-power-on options before sampling.",
    checklist: [
      "CPU family and active cooling vs fanless finned chassis",
      "SO-DIMM slots vs soldered LPDDR5 and M.2 2242 / 2280 / SATA bays",
      "HDMI / DisplayPort multi-screen output, 2.5G LAN and RS232 COM ports",
      "PXE boot, Wake-on-LAN, auto power-on, OS preload and chassis branding",
    ],
    faqs: [
      [
        "Which Weiboer mini PC fits industrial serial-port or kiosk control?",
        "MK800 (/mini-pcs/wb-mc-05/) is a fanless aluminum industrial mini PC featuring dual Intel 2.5G LAN, 6× DB9 RS232 serial ports, PXE boot, Wake-on-LAN and automatic power-on.",
      ],
      [
        "How do N5, N1 and EXR1 differ for commercial office deployments?",
        "N5 provides Intel N95/N100/N150 with soldered 12GB LPDDR5, dual LAN and triple-display output; N1 pairs Intel N150 with upgradeable DDR4 up to 64GB; EXR1 steps up to 6-core/8-core AMD Ryzen HS processors with dual-channel DDR5.",
      ],
      [
        "Do Weiboer mini PCs support Windows Pro, Linux and custom BIOS defaults?",
        "Yes. Platforms list Windows 10 Pro, Windows 11 Pro and Linux/Ubuntu support; confirm OS licensing, preload images and BIOS boot settings in writing before sampling.",
      ],
    ],
    links: [
      ["EXR1 · AMD Ryzen Mini PC", "/mini-pcs/wb-mc-01/"],
      ["MK800 · Fanless 6× RS232 Industrial PC", "/mini-pcs/wb-mc-05/"],
      ["N5 · Dual-LAN Intel N95/N100/N150", "/mini-pcs/wb-mc-02/"],
      ["Mini Desktop · RTX 5070 Mini PC", "/mini-pcs/wb-mc-04/"],
      ["Mini PC Picks by Use Case", "/blog/mini-pc-picks-by-use-case/"],
    ],
  },
  tablets: {
    name: "OEM Android Tablet & Wholesale Android Tablets",
    urlPath: "/tablets/",
    label: "OEM ANDROID TABLET · WHOLESALE ANDROID TABLETS",
    heading: "Wholesale Android tablets, 10 inch tablets Android and 4G LTE fleet builds.",
    body: "Weiboer supplies OEM Android tablet and wholesale Android tablets programs across education, field operations and retail: IP17 and R17 (10.1-inch / 10 inch tablets Android with 4G LTE tablet cellular and WiFi support), GT70 (11.97-inch 6GB/256GB tablet with cellular and WiFi), GT35 (10.95-inch Android 14 Wi-Fi learning tablet) and KM03 (7-inch kids learning tablet). Confirm exact Android build, regional tablet LTE bands, RAM/ROM tier and protective accessories on your pre-production sample.",
    checklist: [
      "Confirmed Android OS build and app/MDM compatibility",
      "Screen size, IPS resolution, RAM/ROM tier and TF expansion",
      "Wi-Fi-only vs 4G LTE regional SIM band support",
      "Boot animation, rear housing logo, kids bumper case and retail box",
    ],
    faqs: [
      [
        "Which Weiboer tablets support 4G cellular SIM connectivity?",
        "IP17 (10.1-inch), R17 (10.1-inch) and GT70 (11.97-inch) list 4G cellular + Wi-Fi support, while GT35 (10.95-inch Android 14) and KM03 (7-inch kids tablet) target Wi-Fi deployments.",
      ],
      [
        "What should buyers verify before approving an Android tablet sample?",
        "Verify the exact Android OS version shipped on the board, regional 4G carrier bands if cellular is used, physical storage capacity, battery runtime under your app workload, and certification needs for your destination market.",
      ],
      [
        "Can Weiboer preload custom apps or boot animations for school and enterprise rollouts?",
        "Yes. Custom boot logos, system language defaults, pre-installed APK workflows and private-label packaging can be scoped during quotation and verified on the sample unit.",
      ],
    ],
    links: [
      ["IP17 · 10.1\" 4G Android Tablet", "/tablets/wb-tb-03/"],
      ["GT70 · 11.97\" 6GB/256GB 4G Tablet", "/tablets/wb-tb-02/"],
      ["GT35 · 10.95\" Android 14 Tablet", "/tablets/wb-tb-01/"],
      ["KM03 · 7\" Kids Educational Tablet", "/tablets/wb-tb-05/"],
      ["Tablet RAM & Storage Buyer Guide", "/blog/tablet-ram-storage-buyer-guide/"],
    ],
  },
  projectors: {
    name: "OEM Smart LED Projectors",
    urlPath: "/projectors/",
    label: "SMART LED PROJECTOR OEM",
    heading: "Portable smart and pocket projectors verified by native specs.",
    body: "Weiboer offers four active LED projector platforms ordered by B2B buyer demand: M6 (380 ANSI 720P pocket projector), HY300 PRO (Android 13 portable projector), HY320 mini (200 ANSI 720P 180-degree rotating Android 11 projector) and YG300 (entry gift/retail mini projector). Always distinguish physical native resolution and measured ANSI lumens from decoded input claims before placing bulk orders.",
    checklist: [
      "Physical native resolution vs maximum supported 1080P/4K input",
      "Measured ANSI lumens, throw ratio and target room lighting",
      "Built-in Android version, Wi-Fi/Bluetooth and HDMI/USB port list",
      "Regional power cord, remote control, body logo and color box",
    ],
    faqs: [
      [
        "What is the difference between native resolution and supported resolution on projector quotes?",
        "Native resolution is the actual physical pixel count projected by the LCD/DLP panel (such as 1280×720 on M6 and HY320 mini), whereas supported resolution only indicates the video signal the mainboard can decode and downscale.",
      ],
      [
        "Which projector models fit portable retail vs entry promotional bundles?",
        "M6 (380 ANSI pocket format), HY300 PRO and HY320 mini (180° rotating stand) fit smart home and portable retail lines, while YG300 (MOQ 10 sets) serves entry-level gift and promotional price points.",
      ],
      [
        "What sample checks reduce returns on private-label projectors?",
        "Test focus uniformity at corners, automatic keystone sharpness loss, fan noise, Wi-Fi streaming stability and HDMI compatibility with target laptops or streaming sticks.",
      ],
    ],
    links: [
      ["M6 · 380 ANSI Pocket 720P Projector", "/projectors/wb-pj-04/"],
      ["HY300 PRO · Android 13 Mini Projector", "/projectors/wb-pj-01/"],
      ["HY320 mini · 180° Rotating Projector", "/projectors/wb-pj-03/"],
      ["Native 720p vs 1080p Buyer Guide", "/blog/projector-native-resolution-screen-size-guide/"],
    ],
  },
  "portable-monitors": {
    name: "Portable Laptop Monitor & Laptop Monitor Extender OEM",
    urlPath: "/portable-monitors/",
    label: "PORTABLE LAPTOP MONITOR · SCREEN EXTENDER FOR LAPTOP",
    heading: "USB-C portable laptop monitor and triple laptop monitor extender builds.",
    body: "Weiboer portable laptop monitor and laptop monitor extender platforms span 13.3-inch to 16-inch IPS displays (1920×1080 and 1920×1200 16:10 options), single-cable USB-C travel screens and portable laptop screen extender / screen extender for laptop assemblies that attach to a notebook lid (WB-MN-01 through WB-MN-06). Confirm USB-C DisplayPort Alt Mode signaling, PD pass-through power, bundled cables and kickstand or clip-on frame mechanics on your sample.",
    checklist: [
      "Panel size (13.3\"–16\"), aspect ratio (16:9 vs 16:10) and brightness",
      "Full-function USB-C DP Alt Mode + PD pass-through vs HDMI input",
      "Single portable screen vs clip-on dual/triple laptop extender mechanics",
      "Included USB-C/HDMI cables, protective sleeve, logo and retail box",
    ],
    faqs: [
      [
        "What host laptop port is required for single-cable USB-C portable monitors?",
        "Single-cable video + power requires a host USB-C port supporting DisplayPort Alt Mode (or Thunderbolt). For laptops with data-only USB-C, confirm HDMI + USB power cable combinations in the retail box.",
      ],
      [
        "Which sizes and aspect ratios are available in the portable monitor catalog?",
        "Current platforms cover compact 13.3-inch 1920×1200 16:10 displays (WB-MN-05, WB-MN-06) and multi-size 14/15.6/16-inch portable and laptop-extender families (WB-MN-01 through WB-MN-04).",
      ],
      [
        "Can cables, folio covers and OSD startup logos be customized?",
        "Yes. Housing logos, OSD startup splash screens, magnetic folio stands, bundled cables and custom drop-tested retail packaging can be specified on OEM quotations.",
      ],
    ],
    links: [
      ["WB-MN-02 · Multi-Size USB-C Monitor", "/portable-monitors/wb-mn-02/"],
      ["WB-MN-03 · Triple-Laptop Extender", "/portable-monitors/wb-mn-03/"],
      ["WB-MN-01 · 1920×1200 Dual USB-C", "/portable-monitors/wb-mn-01/"],
      ["Portable Monitor Picks by Setup", "/blog/portable-monitor-picks-by-setup/"],
    ],
  },
  phones: {
    name: "Private-Label 4G Phones & Rugged Mobile Phones",
    urlPath: "/phones/",
    label: "ANDROID PHONE OEM · RUGGED MOBILE PHONES",
    heading: "Entry 4G LTE phone models and IP68 ruggedized mobile phones.",
    body: "Weiboer smartphone platforms cover cost-effective 4G LTE phone private-label handsets (A56, CAMON50 PRO curved-screen) and high-capacity IP68 rugged mobile phones / ruggedized mobile phones / rugged cell phones (X16, X27, plus 4G and 5G rugged smartphone options KS-10 and KS-20 in the industrial catalog). Match exact LTE/5G frequency bands to destination carriers and verify SoC, RAM/ROM and charger plugs on a working sample.",
    checklist: [
      "Destination country 4G LTE / 5G band compatibility per carrier",
      "Verified SoC, physical RAM/ROM capacity and Android build",
      "Standard slim handset vs IP68 rugged housing and battery mAh",
      "IMEI/regulatory requirements, boot logo, charger plug and box",
    ],
    faqs: [
      [
        "How are Weiboer's four phone platforms positioned for B2B buyers?",
        "A56 and CAMON50 PRO serve entry and curved-display retail smartphone programs, while X16 and X27 provide ruggedized outdoor builds (alongside KS-10 and KS-20 in the industrial catalog).",
      ],
      [
        "Why is regional cellular band verification mandatory before ordering phones?",
        "Carrier LTE bands differ across Latin America, Europe, Africa, the Middle East and Asia. Always send your target country and carriers so the exact radio SKU can be confirmed before sampling.",
      ],
      [
        "What is the sample MOQ for Android smartphone platforms?",
        "Phone listings support low-MOQ sample evaluation (1 to 2 pieces depending on model) so buyers can run live SIM carrier, camera and battery tests first.",
      ],
    ],
    links: [
      ["Entry 4G Phones: A56 vs Camon50 Pro", "/blog/entry-level-4g-android-phone-oem-buyer-guide/"],
      ["Rugged Phone Picks: X27, X16, KS-20, KS-10", "/blog/rugged-phone-picks-x27-x16-ks20-ks10/"],
      ["Industrial Handhelds & Rugged Phones", "/industrial-equipment/"],
    ],
  },
  industrial: {
    name: "Rugged Barcode Scanner, Handheld PDA & Rugged Laptops",
    urlPath: "/industrial-equipment/",
    label: "RUGGED BARCODE SCANNER · INDUSTRIAL HANDHELD OEM",
    heading: "Portable barcode scanner PDAs, 5G rugged smartphones and rugged laptops.",
    body: "Weiboer supplies rugged barcode scanner, portable barcode scanner, ruggedized barcode scanners and rugged barcode reader Android PDAs—led by KP-68, KP-26, KP-58, KP-36 (physical keypad) and KP-18—alongside 4G/5G rugged smartphone platforms (KS-10, KS-20) and rugged industrial laptops (YZ14, LZ-156) for warehouse picking, logistics and field service. Confirm the 1D/2D scan engine module (e.g., CM60), NFC behavior, 4G/5G sub-version and cradle accessories on a sample unit.",
    checklist: [
      "Exact 1D/2D barcode scan engine part number and trigger layout",
      "Touchscreen PDA vs physical keypad (KP-36) vs rugged laptop (YZ14 / LZ-156)",
      "4G vs 5G sub-version chipset, battery capacity and charging dock",
      "Ingress protection documentation, MDM/SDK needs and housing logo",
    ],
    faqs: [
      [
        "Which rugged handheld should warehouse vs field-service buyers test first?",
        "Choose KP-36 when operators wear gloves and type quantities on a physical keypad; test KP-68, KP-26 or KP-58 for 5.5-to-6.5-inch touchscreen 2D barcode workflows; pick KS-10 or KS-20 for large-battery 6.8-inch rugged smartphone use; or evaluate YZ14 and LZ-156 for rugged Windows laptops.",
      ],
      [
        "Why do KS-10 and KS-20 list both 4G and 5G specifications?",
        "Both families ship in separate 4G and 5G hardware sub-versions that use different MediaTek chipsets and battery capacities (for example, 9600mAh on KS-10 4G vs 6200mAh on 5G). Lock the exact sub-version on your quotation.",
      ],
      [
        "How should buyers test barcode scanners before bulk deployment?",
        "Run your actual WMS or field app against clean, faded and shrink-wrapped labels, verify keyboard-wedge or broadcast intent output, and confirm desktop cradle accessories on the approved sample.",
      ],
    ],
    links: [
      ["KP-68 Rugged Mobile Computer", "/industrial-equipment/kp-68/"],
      ["KP-26 Industrial Handheld PDA", "/industrial-equipment/kp-26/"],
      ["KP-36 Keypad Industrial PDA", "/industrial-equipment/kp-36/"],
      ["YZ14 Rugged Laptop", "/laptops/yz14/"],
      ["LZ-156 15.6\" Rugged Laptop", "/laptops/lz-156/"],
      ["Rugged Handheld OEM Buyer Guide", "/blog/rugged-handheld-terminal-oem-buyer-guide/"],
    ],
  },
  "all-in-one-pcs": {
    name: "OEM All-in-One Desktop PCs",
    urlPath: "/all-in-one-pcs/",
    label: "ALL-IN-ONE PC OEM",
    heading: "21.5-inch to 34-inch integrated desktops for office and retail.",
    body: "Weiboer supplies fifteen all-in-one desktop PC platforms spanning 21.5-inch, 23.8-inch, 24-inch, 27-inch and 30/34-inch curved ultrawide displays (including D1, D3, D4, UW-2, UW30, HWC, K2, K4, K7, F1-Y, F6-ST, N-S, T1-S, T3 and Z5). Confirm exact CPU generation, DDR3 vs DDR4 memory board, SSD/HDD bays, touch option, webcam/stand type and carton protection before bulk orders.",
    checklist: [
      "Screen diagonal (21.5\"–34\"), flat vs curved panel and touch option",
      "Motherboard CPU socket/generation, DDR3 vs DDR4 RAM and SSD/HDD",
      "Rear I/O ports, Wi-Fi/Bluetooth, built-in camera and adjustable stand",
      "Bezel/boot logo customization and reinforced transit carton testing",
    ],
    faqs: [
      [
        "Which screen sizes are covered across Weiboer's 15 All-in-One PC models?",
        "The lineup covers 21.5-to-27-inch commercial office and reception desktops (such as D1, D3, D4, HWC, K2, K4, K7) as well as 30-inch and 34-inch curved ultrawide workstations (UW-2, UW30).",
      ],
      [
        "What motherboard details should buyers verify on an AIO PC quotation?",
        "Because AIO housings can accommodate multiple desktop or mobile boards, confirm the exact Intel Core generation, whether memory is DDR3 or DDR4, SSD + HDD configuration, and power supply wattage.",
      ],
      [
        "What is the minimum order quantity for All-in-One PC samples?",
        "Most AIO platforms support 1-to-2 piece sample orders so buyers can inspect display quality, thermal acoustics and packaging protection prior to container or pallet shipments.",
      ],
    ],
    links: [
      ["24\" & 27\" AIO Picks: D4, D3 & D1", "/blog/24-27-inch-all-in-one-picks-d4-d3-d1/"],
      ["UW-2 Ultrawide AIO Buyer Guide", "/blog/uw-2-ultrawide-all-in-one-pc-buyer-guide/"],
      ["AIO DDR3 vs DDR4 & SSD Guide", "/blog/all-in-one-pc-ddr3-vs-ddr4-ssd-hdd-buyer-guide/"],
      ["Mini PC vs All-in-One PC Guide", "/blog/mini-pc-vs-all-in-one-pc-front-desk-guide/"],
    ],
  },
};

export default function CategorySeoContent({
  category,
  items,
}: {
  category: CategoryKey;
  items?: CategoryItemInput[];
}) {
  const item = content[category];
  const baseGraph = items?.length
    ? categoryItemListJsonLd({
        name: item.name,
        description: item.body,
        urlPath: item.urlPath,
        items,
      })["@graph"]
    : [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.szweiboer.com/" },
            { "@type": "ListItem", position: 2, name: item.name, item: `https://www.szweiboer.com${item.urlPath}` },
          ],
        },
      ];

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      ...baseGraph,
      {
        "@type": "FAQPage",
        mainEntity: item.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schemaData} />
      <section className="categorySeoBlock" aria-labelledby={`${category}-seo-heading`}>
        <p className="categorySeoLabel">{item.label} · BUYER GUIDE &amp; FAQ</p>
        <div className="categorySeoGrid">
          <div>
            <h2 id={`${category}-seo-heading`}>{item.heading}</h2>
            <p>{item.body}</p>
          </div>
          <aside className="categorySeoAside">
            <h3>What buyers should confirm</h3>
            <ul>
              {item.checklist.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="categorySeoFaq">
          {item.faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="categorySeoLinks">
          {item.links.map(([label, href]) => (
            <a key={href} href={href}>
              {label} ↗
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
