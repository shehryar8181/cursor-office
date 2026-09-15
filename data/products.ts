import type { Product, ProductCategory } from "@/types/product";

export const productCategories: {
  id: ProductCategory | "all";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "mice", label: "Mice" },
  { id: "keyboards", label: "Keyboards" },
  { id: "printers", label: "Printers" },
  { id: "usbs", label: "USBs" },
];

export const featuredProductSlugs = [
  "keyboard",
  "mouse",
  "printer",
  "usb",
] as const;

export const products: Product[] = [
  // Mouse 371U
  {
    slug: "mouse",
    name: "MOS-371U",
    tagline: "Precision pointing",
    category: "mice",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp2.png",
    video: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/video/mouse.mp4",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/hero-banner.png",
      title: "Built for how",
      accent: "business actually works.",
      description:
        "A low-profile mouse built for long sessions. Optical tracking, quiet clicks, and a shape that stays out of the way of the work.",
    },
    features: [
      {
        title: "1200 DPI Tracking",
        description:
          "Accurate, consistent cursor control for everyday precision work.",
      },
      {
        title: "3 Buttons + Scroll",
        description: "Scroll wheel doubles as a functional third button.",
      },
      {
        title: "Plug & Play",
        description:
          "USB wired — no drivers, no setup, works the moment you connect it.",
      },
      {
        title: "Universal Compatibility",
        description: "Windows XP through 11, and Mac OS.",
      },
    ],
    specs: [
      {
        title: "USB plug and play",
        description:
          "Connect once, work immediately. No drivers, no software, no setup screens — the MOS-371U works the moment it's plugged in.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec1.png",
        imageFirst: false,
      },
      {
        title: "1400mm of reach",
        description:
          "A full 1.4-meter cable gives you the freedom to position the mouse exactly where you need it — compact desk or full workstation.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec2.png",
        imageFirst: true,
      },
      {
        title: "1200 DPI precision",
        description:
          "Consistent, accurate tracking calibrated for everyday precision work — from spreadsheets to design.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec3.png",
        imageFirst: false,
      },
      {
        title: "3 buttons, one wheel",
        description:
          "The scroll wheel doubles as a functional third button — more control without more buttons to learn.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec4.png",
        imageFirst: true,
      },
      {
        title: "Durable ABS plastic",
        description:
          "A rigid, impact-resistant shell, built to hold up under daily handling.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec5.png",
        imageFirst: false,
      },
      {
        title: "Rated to 1,000,000 clicks",
        description:
          "Tested well beyond typical daily use, so performance doesn't fade with time.",
        image: "/images/specs/spec6.png",
        imageFirst: true,
      },
      {
        title: "Works with what you already run",
        description:
          "Windows XP through 11, and Mac OS — no compatibility guesswork.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec7.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "Engineered for a million clicks.",
      description:
        "Every MOS-371U is rated for up to 1,000,000 clicks — tested to keep tracking accurately at 1200 DPI long after cheaper mice start to drift. It's the same standard behind everything we build: precision that holds up under real, daily use.",
      image: "/images/specs/spec6.png",
    },
  },

  // Mouse Compact
  {
    slug: "mouse-compact",
    name: "Cursor MOS Compact",
    tagline: "Small desk, full control",
    category: "mice",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp2.png",
    video: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/video/mouse.mp4",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/hero-banner.png",
      title: "Built for the desk",
      accent: "that has no spare inch.",
      description:
        "Same 1200 DPI tracking in a shorter body — for the workstation that already has a keyboard, a notebook, and a coffee.",
    },
    features: [
      {
        title: "1200 DPI Tracking",
        description: "The same sensor standard as the MOS-371U, in less space.",
      },
      {
        title: "Short footprint",
        description: "Sits close to the keyboard without crowding the pad.",
      },
      {
        title: "Plug & Play",
        description: "USB wired — no drivers, no setup.",
      },
      {
        title: "Quiet travel",
        description: "Low-profile clicks for open-plan desks.",
      },
    ],
    specs: [
      {
        title: "USB plug and play",
        description:
          "Connect once, work immediately. No drivers, no software, no setup screens.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec1.png",
        imageFirst: false,
      },
      {
        title: "Compact reach",
        description:
          "A shorter cable and body for tight desks that still need a full workstation mouse.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec2.png",
        imageFirst: true,
      },
      {
        title: "1200 DPI precision",
        description:
          "Consistent tracking calibrated for everyday precision work.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec3.png",
        imageFirst: false,
      },
      {
        title: "Durable ABS plastic",
        description:
          "A rigid, impact-resistant shell, built to hold up under daily handling.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec5.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "Precision that fits the pad.",
      description:
        "MOS Compact keeps the Cursor tracking standard and drops the extra length. It is the mouse for desks that already work hard.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec5.png",
    },
  },

  // Mouse Silent
  {
    slug: "mouse-silent",
    name: "Cursor MOS Silent",
    tagline: "Quiet clicks, same precision",
    category: "mice",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp2.png",
    video: "https://www.pexels.com/download/video/3195394/",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/hero-banner.png",
      title: "Built for rooms",
      accent: "where the work is loud enough.",
      description:
        "Dampened switches, 1200 DPI tracking, and the same plug-and-play USB standard — without the click that carries across a floor.",
    },
    features: [
      {
        title: "Silent switches",
        description: "Clicks stay at the desk, not across the aisle.",
      },
      {
        title: "1200 DPI Tracking",
        description: "Accurate control for spreadsheets, decks, and design.",
      },
      {
        title: "Plug & Play",
        description: "USB wired — works the moment you connect it.",
      },
      {
        title: "Office ready",
        description: "Built for shared rooms and long sessions.",
      },
    ],
    specs: [
      {
        title: "USB plug and play",
        description:
          "No drivers, no software, no setup screens — it works when it is plugged in.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec1.png",
        imageFirst: false,
      },
      {
        title: "1200 DPI precision",
        description:
          "Consistent, accurate tracking for everyday precision work.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec3.png",
        imageFirst: false,
      },
      {
        title: "Silent click",
        description:
          "Dampened switches for open offices without giving up a third-button scroll.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec4.png",
        imageFirst: true,
      },
      {
        title: "Durable ABS plastic",
        description: "A rigid, impact-resistant shell for daily handling.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec5.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "Quiet enough for the open floor.",
      description:
        "MOS Silent keeps Cursor tracking and drops the noise. It is the mouse for offices that still believe in concentration.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec4.png",
    },
  },

  // Keyboard
  {
    slug: "keyboard",
    name: "KB-039U",
    tagline: "Quiet, tactile, fast",
    category: "keyboards",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp1.png",
    video: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/video/keyboard.mp4",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k1.png",
      title: "Built for the how",
      accent: "business actullay works.",
      description:
        "104 keys · Ergonomic design · Built for business.",
    },
    features: [
      {
        title: "104 Keys",
        description: "Full standard layout — nothing missing, nothing extra.",
      },
      {
        title: "Ergonomic Design",
        description: "ABS plastic build shaped for comfortable, everyday use.",
      },
      {
        title: "UV Character Print",
        description: "Legends that stay sharp and legible — never fade with use.",
      },
      {
        title: "Plug & Play",
        description: "USB wired — no drivers, no setup.",
      },
    ],
    specs: [
      {
        title: "USB 2.0, plug and play",
        description:
          "Connect once, work immediately — no drivers, no setup screens.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k2.png",
        imageFirst: false,
      },
      {
        title: "104 keys, full standard layout",
        description:
          "Keeps arrows and modifiers. Leaves room for the mouse and the notebook.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k7.png",
        imageFirst: true,
      },
      {
        title: "Ergonomic ABS construction",
        description:
          "A shape and material built for hours of comfortable, everyday typing.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k3.png",
        imageFirst: false,
      },
      {
        title: "UV-printed characters, built to last",
        description:
          "Key legends that resist fading, staying legible through years of daily use.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k4.png",
        imageFirst: true,
      },
      {
        title: "Rated to 3,000,000+ presses",
        description:
          "Tested well beyond typical office use, so performance doesn't fade with time.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k5.png",
        imageFirst: false,
      },
      {
        title: "Works with what you already run",
        description:
          "Windows XP through 10 — no compatibility guesswork.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k6.png",
        imageFirst: true,
      },
    ],
    why: {
      title: "Over 3 million presses, and counting.",
      description:
        "Cursor Keyboard is built for the working desk: tactile switches, a compact layout, and a muted sound profile that belongs in an office, not a stage.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k5.png",
    },
  },

  // Keyboard Full
  {
    slug: "keyboard-full",
    name: "Cursor Keyboard Full",
    tagline: "Number pad, same standard",
    category: "keyboards",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp1.png",
    video: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/video/keyboard.mp4",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k7.png",
      title: "Built for the sheet",
      accent: "that still needs a pad.",
      description:
        "Full-size layout, tactile low-profile switches, USB-C — for the desks that live in numbers.",
    },
    features: [
      {
        title: "Full-size layout",
        description: "Number pad included. No reaching for the row.",
      },
      {
        title: "Tactile switches",
        description: "The same muted Cursor feel as the compact board.",
      },
      {
        title: "USB-C",
        description: "One cable. No dongle ritual.",
      },
      {
        title: "White backlight",
        description: "Three levels for early and late sessions.",
      },
    ],
    specs: [
      {
        title: "USB-C plug and play",
        description: "Connect once and type. No drivers, no setup screens.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec1.png",
        imageFirst: false,
      },
      {
        title: "Full-size layout",
        description:
          "Number pad, arrows, and modifiers — for the work that still uses all of them.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec2.png",
        imageFirst: true,
      },
      {
        title: "Low-profile tactile",
        description: "Switches tuned for all-day typing.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec3.png",
        imageFirst: false,
      },
      {
        title: "Durable housing",
        description: "A rigid shell built for daily handling.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec5.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "The pad stays. The noise does not.",
      description:
        "Keyboard Full is for finance, ops, and anyone who still thinks in ten-keys. Same Cursor switches, more keys, no extra theatre.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k7.png",
    },
  },

  // Printer
  {
    slug: "printer",
    name: "CU-P2000W",
    tagline: "Sharp output, every single page.",
    category: "printers",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp3.png",

    video: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/video/printer.mp4",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/p-banner.png",
      title: "Sharp output, every",
      accent: "single page.",
      description:
        "600×600 dpi · 21 pages per minute · First page out in under 8 seconds.",
    },
    features: [
      {
        title: "21 Pages/Minute",
        description: "Fast, reliable output for everyday office demand.",
      },
      {
        title: "Wi-Fi + USB 2.0",
        description:
          "Connect wirelessly or wired — whatever the setup calls for.",
      },
      {
        title: "150-Sheet Input",
        description: "Load more, refill less.",
      },
      {
        title: "First Page < 8 Seconds",
        description: "Minimal wait from send to print.",
      },
    ],
    specs: [
      {
        title: "USB 2.0 and Wi-Fi ready",
        description:
          "Connect wired or wireless — set up however your workspace is arranged.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p1.png",
        imageFirst: false,
      },
      {
        title: "21 pages per minute",
        description:
          "Fast, consistent output built to keep pace with real office volume.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p2.png",
        imageFirst: true,
      },
      {
        title: "600 × 600 DPI clarity",
        description: "Sharp, clean text and detail on every printed page.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p3.png",
        imageFirst: false,
      },
      {
        title: "150-sheet input tray",
        description: "Load more paper, refill less often.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p4.png",
        imageFirst: true,
      },
      {
        title: "Compact, office-ready footprint",
        description:
          "325 × 230 × 183mm and 6.2kg — built to fit real desk space, not dominate it.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p5.png",
        imageFirst: false,
      },
      {
        title: "Works with what you already run",
        description:
          "GDI and PCL language support, connecting easily to standard office systems.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p5.png",
        imageFirst: true,
      },
    ],
    why: {
      title: "Sharp output, every single page.",
      description:
        "The CU-P2000W holds 600×600 dpi resolution at 21 pages per minute, with a first page out in under 8 seconds — consistent performance built for real office volume, not just spec-sheet numbers. The same standard behind everything we make.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/p-banner.png",
    },
  },

  // Printer Desk
  {
    slug: "printer-desk",
    name: "Cursor Printer Desk",
    tagline: "Beside the monitor, not the hallway",
    category: "printers",
    image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp3.png",
    video: "https://www.pexels.com/download/video/8061487/",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/product/fp3.png",
      title: "Built to sit",
      accent: "where the work already is.",
      description:
        "A shorter laser for the actual desk — 24 ppm, Wi-Fi or USB-C, and a chassis that does not need its own room.",
    },
    features: [
      {
        title: "Desktop chassis",
        description: "Sits beside the monitor instead of down the hall.",
      },
      {
        title: "24 ppm",
        description: "Fast enough for the jobs that still have to be paper.",
      },
      {
        title: "Wi-Fi / USB-C",
        description: "Share it, or keep it on one desk.",
      },
      {
        title: "Quiet standby",
        description: "Present without filling the room.",
      },
    ],
    specs: [
      {
        title: "Wi-Fi or USB-C",
        description: "Network when you share it. Cable when you don't.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec1.png",
        imageFirst: false,
      },
      {
        title: "Desktop footprint",
        description:
          "A shorter chassis for the workstation, not a dedicated print room.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec2.png",
        imageFirst: true,
      },
      {
        title: "24 ppm laser",
        description: "Monochrome output for contracts, forms, and clean text.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec3.png",
        imageFirst: false,
      },
      {
        title: "Quiet standby",
        description: "Stays on the desk without filling the room.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec5.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "Print without leaving the desk.",
      description:
        "Printer Desk is the shorter Cursor laser — same clean type, less floor, meant to live next to the work instead of a closet.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/p2.png",
    },
  },

  // USB
  {
    slug: "usb",
    name: "DATA TRAVELER",
    tagline: "Carry the desk with you",
    category: "usbs",
    image: "/images/product/fp4.png",
    video: "https://www.pexels.com/download/video/5725962/",

    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/usb-banner.png",
      title: "Built for how ",
      accent: "business actually works.",
      description: "USB 3.1/3.0 · Available in 32GB–256GB.",
    },
    features: [
      {
        title: "USB 3.1 / 3.0",
        description: "Fast, backward-compatible connectivity.",
      },
      {
        title: "Multi-Device Ready",
        description: "Works across laptops, desktops, and notebooks.",
      },
      {
        title: "2-Year Warranty",
        description: "Longer coverage than the rest of the lineup.",
      },
      {
        title: "Multiple Capacities",
        description: "32GB, 64GB, 128GB, and 256GB options.",
      },
    ],
    specs: [
      {
        title: "USB 3.1 / 3.0",
        description:
          "Fast, reliable transfer with full backward compatibility.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/u1.png",
        imageFirst: false,
      },
      {
        title: "Works across your devices",
        description:
          "Laptop, desktop, or notebook — one drive, no compatibility guesswork.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/u2.png",
        imageFirst: true,
      },
      {
        title: "2 years of coverage",
        description:
          "Longer warranty than the rest of the lineup, for the drive holding your files.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/u3.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "Backed for two years.",
      description:
        "Every Cursor Data Traveler carries a 2-year limited warranty — longer coverage than the rest of the lineup, for the drive you're trusting with your files every day.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/u2.png",
    },
  },

  // USB 128
  {
    slug: "usb-128",
    name: "Cursor USB 128",
    tagline: "The everyday carry",
    category: "usbs",
    image: "/images/product/fp4.png",
    video: "https://www.pexels.com/download/video/4166763/",
    hero: {
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k2.png",
      title: "Built for the files",
      accent: "you still hand over.",
      description:
        "128 GB, USB-C, anodized aluminum — the everyday Cursor drive for decks and contracts.",
    },
    features: [
      {
        title: "128 GB",
        description: "Enough for the week’s decks, not a whole archive.",
      },
      {
        title: "USB-C 3.2",
        description: "Up to 400 MB/s read.",
      },
      {
        title: "Aluminum body",
        description: "Anodized metal, pocket scale.",
      },
      {
        title: "Everyday carry",
        description: "The stick that stays on the keyring.",
      },
    ],
    specs: [
      {
        title: "USB-C 3.2",
        description: "Plug into the laptop you already carry.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec1.png",
        imageFirst: false,
      },
      {
        title: "Pocket carry",
        description: "A body meant for a keyring or a laptop sleeve.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec2.png",
        imageFirst: true,
      },
      {
        title: "Up to 400 MB/s",
        description: "Fast enough for the files that move before a meeting.",
        image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/spec3.png",
        imageFirst: false,
      },
    ],
    why: {
      title: "Smaller drive. Same standard.",
      description:
        "USB 128 is the everyday Cursor carry — enough space for the work that still moves by hand, without the extra capacity you will not fill.",
      image: "https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/specs/k2.png",
    },
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts() {
  return featuredProductSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
}

export function getRelatedProducts(slug: string, limit = 3) {
  const featured = getFeaturedProducts().filter(
    (product) => product.slug !== slug,
  );

  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }

  const rest = products.filter(
    (product) =>
      product.slug !== slug &&
      !featured.some((item) => item.slug === product.slug),
  );

  return [...featured, ...rest].slice(0, limit);
}
