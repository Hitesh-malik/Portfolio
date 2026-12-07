import type { Project } from "./site";

/**
 * The projects in the Work section, in this order. To add one, copy an entry
 * and run `npm run screenshots` to save its screenshot to public/work/.
 *
 * Websites play live in an iframe on the card. Play Store, VS Code Marketplace
 * and GitHub pages refuse iframes, so those show their screenshot instead.
 */
type Entry = {
  title: string;
  /** Main link: the live site, store or marketplace page. */
  url: string;
  summary: string;
  type: "Website" | "Web App" | "Mobile App" | "VS Code Extension";
  stack: string[];
  year: number;
  client?: string;
  features?: string[];
  /** Extra buttons in the project modal. */
  links?: { label: string; href: string }[];
};

const delanki = (slug: string) => ({ label: "Case study", href: `https://www.delanki.com/product/${slug}` });
const github = (repo: string) => ({ label: "View code", href: `https://github.com/${repo}` });

const entries: Entry[] = [
  {
    title: "The Dry Factory",
    url: "https://thedryfactory.com/",
    summary: "Online store for freeze-dried fruit snacks, smoothie premixes and fruit chocolates, made in India.",
    type: "Website",
    stack: ["React", "Vite", "TypeScript"],
    year: 2026,
    client: "The Dry Factory",
    links: [github("MAyankprine20001/freeze-dried-fruit-store")],
  },
  {
    title: "TradingSpear",
    url: "https://www.tradingspear.com/",
    summary: "Forex broker website covering account types, trading platforms, markets and trader tools, with live TradingView tickers.",
    type: "Website",
    stack: ["HTML", "Bootstrap", "jQuery", "Swiper"],
    year: 2026,
    client: "TradingSpear",
    features: [
      "Standard, Commission and STP Pro account pages",
      "Economic calendar, market news, calculators and signals",
      "Live TradingView ticker tape and language switcher",
    ],
  },
  {
    title: "Algo Bank",
    url: "https://algobanc.com/",
    summary: "Trading website for gold, shares, currency and crypto, with account opening, platform and market pages.",
    type: "Website",
    stack: ["HTML", "Bootstrap", "jQuery"],
    year: 2026,
    client: "Algo Bank",
    features: [
      "Gold, shares, currency and crypto trading pages",
      "Market spreads & swaps tables for Forex, CFDs, metals and indices",
      "RTL / LTR layouts with an English, Dutch and Spanish switcher",
    ],
  },
  {
    title: "Vectofi",
    url: "https://vectofi.delanki.com/",
    summary: "Developer-first SVG icon library with interactive lab and code generators.",
    type: "Web App",
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    year: 2026,
    client: "Delanki Studio",
    features: ["Interactive SVG laboratory editor", "Static & animated icon suite", "Multi-framework code generator"],
    links: [delanki("vectofi")],
  },
  {
    title: "Kurush-Yarn",
    url: "https://kurush-yarn.vercel.app/",
    summary: "A soft-futuristic digital gallery showcasing handcrafted textile art.",
    type: "Web App",
    stack: ["React", "TypeScript", "PWA", "Tailwind CSS"],
    year: 2026,
    client: "Delanki Studio",
    features: ["Soft-futuristic WebGL interactive showcase", "PWA offline support", "Tactile digital art exhibition"],
    links: [delanki("kurush-yarn")],
  },
  {
    title: "Folzo",
    url: "https://folzo.delanki.com/",
    summary: "Unified public cloud explorer turning shared folders into clean, browsable libraries.",
    type: "Web App",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    year: 2026,
    client: "Delanki Studio",
    features: [
      "10+ cloud drives, repos & web indexes",
      "In-browser image, video, PDF & audio previews",
      "Zero sign-in & strict public-links-only policy",
    ],
    links: [delanki("folzo")],
  },
  {
    title: "Sticky Notes for VS Code",
    url: "https://marketplace.visualstudio.com/items?itemName=Ankit628792.sticky-notes",
    summary: "Manage inline sticky notes and TODO comments directly inside the code editor.",
    type: "VS Code Extension",
    stack: ["TypeScript", "VS Code Extension API", "Node.js", "NPM"],
    year: 2025,
    client: "Delanki Studio",
    features: ["Interactive sidebar panel", "Editor gutter badges", "2-way file navigation"],
    links: [delanki("sticky-notes")],
  },
  {
    title: "Early Learner",
    url: "https://play.google.com/store/apps/details?id=com.delanki.earlylearner",
    summary: "Simple learning app for kids to explore alphabets, numbers, and drawing.",
    type: "Mobile App",
    stack: ["React Native", "Android", "Material 3", "SQLite"],
    year: 2026,
    client: "Delanki Studio",
    features: ["Handwriting tracing canvas for letters", "Clear audio pronunciation for words", "Offline progress saved locally"],
    links: [delanki("early-learner")],
  },
  {
    title: "Jira & GitHub Linker",
    url: "https://marketplace.visualstudio.com/items?itemName=Ankit628792.jira-github-linker",
    summary: "Instantly turn Jira tickets and GitHub issues/PRs into clickable links in VS Code.",
    type: "VS Code Extension",
    stack: ["TypeScript", "VS Code Extension API", "JavaScript", "esbuild"],
    year: 2025,
    client: "Delanki Studio",
    features: ["Clickable Jira & GitHub references", "Hover & CodeLens quick actions", "Keyboard-driven command workflow"],
    links: [delanki("jira-github-linker")],
  },
  {
    title: "Love Alarm 2.0",
    url: "https://lovealarm2.vercel.app/",
    summary: "Proximity alerts powered by a 10-meter accuracy location engine.",
    type: "Mobile App",
    stack: ["React Native", "MERN Stack", "React Query", "Socket.IO"],
    year: 2023,
    client: "Delanki Studio",
    features: ["10-meter high-precision radius accuracy", "Real-time Socket.IO mutual-interest alerts", "Optimized React Query location state"],
    links: [delanki("love-alarm")],
  },
  {
    title: "Qrazy",
    url: "https://qrazy.vercel.app/dashboard",
    summary: "Smart QR verification system to protect brands from fake products, with rewards and sales tracking.",
    type: "Web App",
    stack: ["Next.js", "Shadcn UI", "TypeScript", "Tailwind CSS"],
    year: 2024,
    client: "Delanki Studio",
    features: ["Smart QR authenticity scanner", "Real-time counterfeit incident map", "Brand loyalty & rewards engine"],
    links: [github("Ankit628792/qrazy"), delanki("qrazy")],
  },
  {
    title: "Respira",
    url: "https://play.google.com/store/apps/details?id=com.delanki.respira",
    summary: "Calming breathing assistant for daily relaxation and lung training.",
    type: "Mobile App",
    stack: ["Android", "Jetpack Compose", "Room Database", "Kotlin"],
    year: 2026,
    client: "Delanki Studio",
    features: ["Custom breathing timers and paces", "Gentle haptic vibration cues", "Calming ambient relaxation sounds"],
    links: [delanki("respira")],
  },
  {
    title: "Syntax Storyteller",
    url: "https://marketplace.visualstudio.com/items?itemName=Ankit628792.syntax-storyteller",
    summary: "Bring your code to life with creative, narrative-style comments across 13+ genres.",
    type: "VS Code Extension",
    stack: ["TypeScript", "VS Code Extension API", "Node.js", "AST Parser"],
    year: 2025,
    client: "Delanki Studio",
    features: ["13+ narrative writing genres", "Command Palette & context menu trigger", "Instant code-to-story comment generator"],
    links: [delanki("syntax-storyteller")],
  },
  {
    title: "Penta Cab",
    url: "https://penta-cabs-frontend.vercel.app/",
    summary: "Taxi booking site for outstation, local and airport rides, with one-way and round-trip booking.",
    type: "Website",
    stack: ["Next.js", "TypeScript"],
    year: 2025,
    client: "Penta Cab",
    links: [github("MAyankprine20001/Penta_Cabs_frontend")],
  },
  {
    title: "StarFish",
    url: "https://template1-zeta.vercel.app/",
    summary: "Travel website landing page with a bold illustrated hero.",
    type: "Website",
    stack: ["React", "Vite", "JavaScript"],
    year: 2024,
    links: [github("MAyankprine20001/WebsiteRepo")],
  },
  {
    title: "Krishi",
    url: "https://krishi-seven.vercel.app/",
    summary: "Fashion e-commerce storefront with category navigation, search, cart and a light/dark theme toggle.",
    type: "Website",
    stack: ["React", "Vite"],
    year: 2025,
    links: [github("MAyankprine20001/KRISHI")],
  },
  {
    title: "Cool Games",
    url: "https://coolgaming.vercel.app/",
    summary: "Landing page for an online gaming and streaming community.",
    type: "Website",
    stack: ["React", "Vite", "JavaScript"],
    year: 2023,
    links: [github("MAyankprine20001/coolgaming")],
  },
  {
    title: "Shops Dashboard",
    url: "https://dash-board-assigment.vercel.app/",
    summary: "Sales admin dashboard with revenue cards, recent orders, live updates and a customer review chart.",
    type: "Web App",
    stack: ["React", "JavaScript"],
    year: 2023,
    links: [github("MAyankprine20001/DashBoardAssigment")],
  },
  {
    title: "Ottrali",
    url: "https://ottfile.vercel.app/",
    summary: "Corporate website template for a construction company.",
    type: "Website",
    stack: ["HTML", "CSS"],
    year: 2025,
    links: [github("MAyankprine20001/ottfile")],
  },
  {
    title: "CentricOne",
    url: "https://agency-site-delta-lilac.vercel.app/",
    summary: "Website for a mobile app, web & AI development agency, with service pillars, case studies and a project cost estimator.",
    type: "Website",
    stack: ["Next.js", "React", "Tailwind CSS"],
    year: 2026,
    client: "CentricOne",
    features: [
      "Six service pillars with dedicated detail pages",
      "Drag / swipe / rotate case-study carousel",
      "Project cost estimator and discovery-call booking",
    ],
  },
];

/** Hosts that refuse to be shown in an iframe. */
const NO_IFRAME = ["play.google.com", "marketplace.visualstudio.com", "github.com"];

function primaryLabel(url: string): string {
  const host = new URL(url).host;
  if (host === "play.google.com") return "Get it on Google Play";
  if (host === "marketplace.visualstudio.com") return "Install extension";
  return "Visit live site";
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Colour themes for the frame around each preview. */
const ART: Project["art"][] = [
  { from: "#f7b27a", to: "#c8622e", accent: "#fff1e0", ink: "#3b1a0b", variant: "dunes" },
  { from: "#2a2633", to: "#14121a", accent: "#b9a6ff", ink: "#ece7ff", variant: "grid" },
  { from: "#f3d9f0", to: "#d38fc8", accent: "#15120f", ink: "#2b0f28", variant: "blocks" },
  { from: "#c9ecef", to: "#6cc3cf", accent: "#ffffff", ink: "#0d3439", variant: "orbs" },
  { from: "#e9d6b9", to: "#b98a57", accent: "#2a1a0d", ink: "#2a1a0d", variant: "bars" },
  { from: "#bfe3d6", to: "#3f8f86", accent: "#fef6e4", ink: "#0e2f2b", variant: "waves" },
];

export const projects: Project[] = entries.map((e, i) => {
  const slug = slugify(e.title);
  return {
    slug,
    title: e.title,
    client: e.client ?? "Personal project",
    category: e.client === "Delanki Studio" ? `Delanki · ${e.type}` : e.type,
    year: e.year,
    summary: e.summary,
    results: [
      { value: e.type, label: "Platform" },
      { value: e.stack[0], label: "Built with" },
      { value: String(e.year), label: "Year" },
    ],
    services: e.stack,
    features: e.features,
    art: ART[i % ART.length],
    image: `/work/${slug}.png`,
    url: e.url,
    links: [{ label: primaryLabel(e.url), href: e.url }, ...(e.links ?? [])],
    previewUrl: e.url,
    embeddable: !NO_IFRAME.includes(new URL(e.url).host),
  };
});

/** The numbers in the Stats section, counted from the projects above so they stay current. */
const years = entries.map((e) => e.year);
export const stats = [
  { value: entries.length, suffix: "", label: "Projects shipped" },
  { value: new Set(entries.flatMap((e) => (e.client ? [e.client] : []))).size, suffix: "", label: "Clients & brands" },
  { value: new Set(entries.flatMap((e) => e.stack)).size, suffix: "", label: "Technologies used" },
  { value: Math.max(...years) - Math.min(...years), suffix: "+", label: "Years building" },
];
