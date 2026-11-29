export interface ProjectItem {
  slug: string;
  title: string;
  category: "BRAND" | "WEB";
  year: string;
  heroImage: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  gallery: {
    banner1: string;
    besideSolution: string;
    banner2: string;
    pairLeft: string;
    pairRight: string;
  };
  moreProjects: [string, string];
}

export const SITE_META = {
  title: "ASAKE® — Branding & Web Design Studio",
  description:
    "ASAKE® is a creative design studio crafting bold brands, websites, and digital experiences built to grow with your vision and leave a lasting impression.",
  ogImage: "https://framerusercontent.com/images/TZR41rfoEVuw1Dr8FVNRc7WSM.png",
  faviconLight: "https://framerusercontent.com/images/4exqeefa8MmZ32fbKYayBYVHyJA.png",
  faviconDark: "https://framerusercontent.com/images/oW2R6ffAX3IIi2OKfjUrNhTomM.png",
  appleIcon: "https://framerusercontent.com/images/NyfGBimfQSdfCMVNDIfglwlvEg.png",
  tagline:
    "Creating bold brands and beautiful experiences that leave a lasting impression.",
  taglineUpper:
    "CREATING BOLD BRANDS AND BEAUTIFUL EXPERIENCES THAT LEAVE A LASTING IMPRESSION.",
};

export const NAV_ITEMS = [
  { label: "HOME", footerLabel: "Home", href: "/" },
  { label: "WORK", footerLabel: "Works", href: "/works" },
  { label: "STUDIO", footerLabel: "Studio", href: "/studio" },
  { label: "SERVICES", footerLabel: "Services", href: "/services" },
  { label: "CONTACT", footerLabel: "Contact", href: "/contact" },
] as const;

export const SOCIAL_ITEMS = [
  { label: "X (Twitter)", href: "https://x.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
] as const;

export const HERO_IMAGES = {
  desktop:
    "https://framerusercontent.com/images/lfnwzyokz5LyxleydYzJ9QYMv0.png?width=2400&height=1600",
  mobile:
    "https://framerusercontent.com/images/uTRlmAbpmIevcuO6uRMjVEGlz4Y.png?width=864&height=1821",
};

export const HOME_IMAGES = {
  manifestoPlate:
    "https://framerusercontent.com/images/2tJO4dVvYA28PSYoi4dHsjNVBjM.png?width=800&height=1000",
  studioPortrait:
    "https://framerusercontent.com/images/6L0KBHEcg2GGlOjZVzSz16eJQ.png?width=2960&height=2652",
};

export const HOME_SERVICES = [
  {
    index: "(01)",
    title: "ART DIRECTION",
    image:
      "https://framerusercontent.com/images/pi9N11ksfmjbjJzwvDOocq4vs.webp?width=2048&height=1365",
  },
  {
    index: "(02)",
    title: "BRAND DESIGN",
    image:
      "https://framerusercontent.com/images/McyJqnzyLPOdHsoWqQCr9hqPQts.webp?width=600&height=900",
  },
  {
    index: "(03)",
    title: "WEB DESIGN",
    image:
      "https://framerusercontent.com/images/EaxCrzktfl9gc1QmhvRd3Kh3Ens.jpg?width=2000&height=1500",
  },
  {
    index: "(04)",
    title: "FRAMER DEV",
    image:
      "https://framerusercontent.com/images/VL0cS1Ckrt9xC27iSLTSritjjGg.png?width=2000&height=1501",
  },
  {
    index: "(05)",
    title: "UI / UX",
    image:
      "https://framerusercontent.com/images/zdwDaJwDUc4yO0dAmhhtpaHHHKU.png?width=1800&height=1348",
  },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "podolski",
    title: "PODOLSKI",
    category: "BRAND",
    year: "2025",
    heroImage:
      "https://framerusercontent.com/images/9TGpISS5pVmQerEzvBGIW3TX5Z8.png?width=1100&height=1194",
    deliverables: [
      "Brand Strategy",
      "Brand Identity",
      "Icon Design",
      "Illustrations",
    ],
    challenge:
      "Aurora Coffee approached us with a vision to transform their growing café business into a recognisable lifestyle brand. The challenge was to create a visual identity that reflected their commitment to quality, craftsmanship, and community while standing out in a competitive market.",
    solution:
      "Our work included brand strategy, logo design, packaging, typography, and a responsive website experience. The result was a modern yet approachable identity that strengthened brand recognition and created a consistent customer experience across every touchpoint.",
    gallery: {
      banner1:
        "https://framerusercontent.com/images/3NKXHqhKMQhowDqY3crtyK7d2Vk.png?width=2240&height=1200",
      besideSolution:
        "https://framerusercontent.com/images/ouB4bhUKTBFldtLVLNR9QLYnw.png?width=1290&height=1200",
      banner2:
        "https://framerusercontent.com/images/IwhOOebv97MsGFaWBOk6Rdjg8.png?width=2240&height=1200",
      pairLeft:
        "https://framerusercontent.com/images/OkPEGcal9oTBK7OzGlzD0fuWpY.png?width=1100&height=1200",
      pairRight:
        "https://framerusercontent.com/images/1ezJyoFMitPwJT3lZCPrTN5xQQ.png?width=1100&height=1200",
    },
    moreProjects: ["kunuski", "garriski"],
  },
  {
    slug: "kunuski",
    title: "KUNUSKI",
    category: "WEB",
    year: "2025",
    heroImage:
      "https://framerusercontent.com/images/tqEHVM6W3GHB3Fw9dvXbF9t25Y.png?width=1100&height=1194",
    deliverables: [
      "Brand Strategy",
      "Brand Identity",
      "Icon Design",
      "Illustrations",
    ],
    challenge:
      "KUNUSKI approached us with a vision to transform their innovative technology startup into a trusted digital solutions brand. The challenge was to create a visual identity that reflected their focus on innovation, reliability, and simplicity while standing out in a competitive market.",
    solution:
      "Our work included brand strategy, logo design, UI design, typography, and a responsive website experience. The result was a modern yet professional identity that strengthened brand recognition and created a seamless customer experience across every digital touchpoint.",
    gallery: {
      banner1:
        "https://framerusercontent.com/images/n0ku01u27z9PM5B5ct9vLOaOCL8.png?width=2240&height=1200",
      besideSolution:
        "https://framerusercontent.com/images/CAR4PKuMGv1DGviDKToazpMs.png?width=1290&height=1200",
      banner2:
        "https://framerusercontent.com/images/LCaYVCxbUn7YmtWHzNCPZmzf6pU.png?width=2240&height=1200",
      pairLeft:
        "https://framerusercontent.com/images/XLfaO6nIzxtzuk2ShRF1SK5QqrA.png?width=1100&height=1200",
      pairRight:
        "https://framerusercontent.com/images/YJvFLksHM1SGy1c1y5mr9SNKNVQ.png?width=1100&height=1200",
    },
    moreProjects: ["podolski", "garriski"],
  },
  {
    slug: "garriski",
    title: "GARRISKI",
    category: "WEB",
    year: "2025",
    heroImage:
      "https://framerusercontent.com/images/TSn6fM9feHhvq2m8hzLYkc4Puo.png?width=2400&height=1600",
    deliverables: [
      "Brand Strategy",
      "Brand Identity",
      "Icon Design",
      "Illustrations",
    ],
    challenge:
      "GARRISKI approached us with a vision to elevate their emerging streetwear label into a bold contemporary fashion brand. The challenge was to create a visual identity that reflected their passion for originality, confidence, and culture while standing apart in a competitive industry.",
    solution:
      "Our work included brand strategy, logo design, packaging, typography, and a responsive e-commerce website experience. The result was a distinctive yet versatile identity that increased brand recognition and delivered a cohesive customer experience across every digital and physical touchpoint.",
    gallery: {
      banner1:
        "https://framerusercontent.com/images/jwv31Ie4WP5pLcYpUbn0SgVJq7Q.png?width=2240&height=1200",
      besideSolution:
        "https://framerusercontent.com/images/7WIgSsszG5jbQep40RCpdXE8F7g.png?width=1290&height=1200",
      banner2:
        "https://framerusercontent.com/images/WbSCffu9043FSlI4rm5NDdt9M.png?width=2240&height=1200",
      pairLeft:
        "https://framerusercontent.com/images/EA8xODIt2QFxznGdbDDBGDcCcrE.png?width=1100&height=1200",
      pairRight:
        "https://framerusercontent.com/images/cdAQIqABHWazvzvJQJGgAzPSmTw.png?width=1100&height=1200",
    },
    moreProjects: ["podolski", "kunuski"],
  },
  {
    slug: "ebaski",
    title: "EBASKI",
    category: "BRAND",
    year: "2025",
    heroImage:
      "https://framerusercontent.com/images/aolWMzgUMdumYYLO5YJ5lVUDWg.png?width=2400&height=1600",
    deliverables: [
      "Brand Strategy",
      "Brand Identity",
      "Icon Design",
      "Illustrations",
    ],
    challenge:
      "EBASKI approached us with a vision to transform their premium skincare collection into a memorable beauty lifestyle brand. The challenge was to create a visual identity that reflected their commitment to wellness, purity, and confidence while standing out in a competitive market.",
    solution:
      "Our work included brand strategy, logo design, packaging, typography, and a responsive website experience. The result was an elegant yet approachable identity that strengthened brand recognition and created a consistent customer experience across every customer touchpoint.",
    gallery: {
      banner1:
        "https://framerusercontent.com/images/ZUnkDfBgICwDvIHzYmGcDskUgsw.png?width=2240&height=1200",
      besideSolution:
        "https://framerusercontent.com/images/HVKdLM0pRPk9ESmHvtUJym1t8.png?width=1290&height=1200",
      banner2:
        "https://framerusercontent.com/images/n23hiLpueiMfQrqhz6Ik4bQIzM.png?width=2240&height=1200",
      pairLeft:
        "https://framerusercontent.com/images/4u9JQ3xXibUpgF6my91zzps6vAQ.png?width=1100&height=1200",
      pairRight:
        "https://framerusercontent.com/images/rwQjgoNrsuaKlrCV1fKHcKaRVVM.png?width=1100&height=1200",
    },
    moreProjects: ["podolski", "kunuski"],
  },
];

export const WORKS_HERO_IMAGE =
  "https://framerusercontent.com/images/RPicQhgyJp9WM2n0sV8MwfWCys.png?width=3600&height=2400";

export const STUDIO_DATA = {
  centerImage:
    "https://framerusercontent.com/images/SprEUe8dgexwN2JT70y68m9rzKg.png?width=1440&height=1799",
  smallLeftImage:
    "https://framerusercontent.com/images/l3PrpXPwNFo09wpln0MyD9bl6g.png?width=1443&height=2048",
  smallRightImage:
    "https://framerusercontent.com/images/3xgOFZbVVc6mBvH7YX69rdTAs8.png?width=540&height=720",
  clientsBackdrop:
    "https://framerusercontent.com/images/LYzgBbWOfNrsPwQEcoRqAMdDknA.png?width=904&height=1200",
  introParagraph:
    "Asake is a creative studio dedicated to building thoughtful brands, digital experiences, and visual identities that leave a lasting impression.",
  secondaryParagraph:
    "From brand identities to digital, we create work that helps businesses stand out in a crowded world. Thoughtful design, attention to detail, and purposeful execution guide everything we do.",
  statement: "WE COMBINE STRATEGY AND DESIGN TO BUILD BOLD BRANDS.",
  clients: [
    "Ayuryn Group",
    "Nova Lane",
    "Elara Studios",
    "Kinetic & Co",
    "Mono Arc",
    "Lumiere Goods",
    "Vertex House",
  ],
};

export const SERVICES_PAGE_DATA = {
  heroImage:
    "https://framerusercontent.com/images/2ZogVBPzaUjxhC63GRI6KlqXg.png?width=878&height=1098",
  sections: [
    {
      number: "1",
      titleLines: ["BRAND", "IDENTITY", "DESIGN"],
      items: [
        "Logo Design",
        "Visual Identity",
        "Typography",
        "Brand Guidelines",
        "Rebranding",
      ],
      description:
        "We create distinctive visual identities that define how your brand looks, feels, and communicates across every touchpoint.",
      image:
        "https://framerusercontent.com/images/zQpp86WORzTQAeqow8FfsAhsDFk.png?width=1782&height=1188",
    },
    {
      number: "2",
      titleLines: ["WEB", "DESIGN /", "DEV"],
      items: [
        "Web Design",
        "UI/UX Design",
        "Framer Dev",
        "Figma Design",
        "Javascript",
      ],
      description:
        "We design and build modern, high-performing websites that are intuitive, responsive, and tailored to deliver seamless experiences.",
      image:
        "https://framerusercontent.com/images/HL3vWBcB1vh5i11PN0uGN6ld1Y.png?width=1800&height=1200",
    },
    {
      number: "3",
      titleLines: ["ART /", "CREATIVE", "DIRECTION"],
      items: [
        "Campaign Direction",
        "Visual Storytelling",
        "Photoshoot Direction",
        "Content Direction",
        "Brand Aesthetic",
      ],
      description:
        "We shape the visual and conceptual direction of your brand, ensuring consistency, clarity, and a strong creative vision across all output.",
      image:
        "https://framerusercontent.com/images/R2KZVNwXwHXykL8sKvlDf0LtA.jpg?width=1800&height=1500",
    },
  ],
};

export const CONTACT_DATA = {
  heroImage:
    "https://framerusercontent.com/images/XzyoA4B6xBW4NKzuyTGWPOvvsZg.png?width=673&height=1200",
  emailLine1: "AKINANDED",
  emailLine2: "@GMAIL.COM",
  locationLine1: "OKE MAPO,",
  locationLine2: "MONACO",
};

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
