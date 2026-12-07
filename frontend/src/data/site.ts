/**
 * All site content lives here. Edit this file to change the studio name,
 * services, projects, testimonials, etc. Later this can be served by the backend.
 */

export const site = {
  name: "Mirage Studio",
  short: "Mirage",
  tagline: "Design & Engineering Studio",
  description:
    "We design and build brands, websites and digital products that move people — and move the numbers.",
  email: "hello@miragestudio.co",
  phone: "+1 (555) 014-2290",
  location: "Remote · Worldwide",
  founded: 2016,
  year: 2026,
  socials: [
    { label: "Dribbble", href: "#" },
    { label: "Behance", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Fictional client wordmarks — `style` picks a typographic treatment. */
export const clients: { name: string; style: "serif" | "sans" | "mono" | "italic" }[] = [
  { name: "Northpeak", style: "sans" },
  { name: "lumen", style: "italic" },
  { name: "VANTA LABS", style: "mono" },
  { name: "Oasis & Co", style: "serif" },
  { name: "kinfolk", style: "sans" },
  { name: "Halcyon", style: "italic" },
  { name: "ORBIT/9", style: "mono" },
  { name: "Saltwater", style: "serif" },
];

export type Service = {
  no: string;
  title: string;
  description: string;
  tags: string[];
  color: "sky" | "peach" | "sage" | "lilac" | "paper" | "ember";
  icon: "brand" | "web" | "app" | "strategy" | "commerce" | "motion";
};

export const services: Service[] = [
  {
    no: "01",
    title: "Brand Identity",
    description:
      "Naming, logo systems, typography and voice — an identity built to be remembered and to scale.",
    tags: ["Logo", "Guidelines", "Art direction"],
    color: "peach",
    icon: "brand",
  },
  {
    no: "02",
    title: "Web Design & Build",
    description:
      "Fast, accessible, award-worthy websites with motion that tells your story and converts.",
    tags: ["Next.js", "CMS", "Animation"],
    color: "sky",
    icon: "web",
  },
  {
    no: "03",
    title: "Mobile Apps",
    description:
      "Native-feeling iOS and Android products, from the first prototype to App Store launch.",
    tags: ["iOS", "Android", "React Native"],
    color: "sage",
    icon: "app",
  },
  {
    no: "04",
    title: "Product Strategy & UX",
    description:
      "Research, workshops and roadmaps that turn fuzzy ideas into a clear, testable product.",
    tags: ["Research", "Prototyping", "Testing"],
    color: "lilac",
    icon: "strategy",
  },
  {
    no: "05",
    title: "E-commerce",
    description:
      "Storefronts that feel like a flagship — headless commerce, checkout optimisation and growth.",
    tags: ["Shopify", "Headless", "CRO"],
    color: "paper",
    icon: "commerce",
  },
  {
    no: "06",
    title: "Motion & 3D",
    description:
      "Product films, interactive 3D and micro-interactions that give your brand a pulse.",
    tags: ["WebGL", "Lottie", "Video"],
    color: "ember",
    icon: "motion",
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: number;
  summary: string;
  /** Optional case-study text; the modal hides these sections when missing. */
  challenge?: string;
  solution?: string;
  results: { value: string; label: string }[];
  services: string[];
  /** Colours of the frame around the preview (and the fallback artwork). */
  art: {
    from: string;
    to: string;
    accent: string;
    ink: string;
    variant: "dunes" | "orbs" | "grid" | "bars" | "waves" | "blocks";
  };
  /** Optional screenshot: a path in /public (e.g. "/work/aurora.jpg") or a full https URL. */
  image?: string;
  /** Main link, shown on the card (live site, store listing or repo). */
  url?: string;
  /** Buttons in the project modal, e.g. "Visit live site", "View code", "Case study". */
  links?: { label: string; href: string }[];
  /** Page shown in the live preview: an iframe when the site allows embedding, else its screenshot. */
  previewUrl?: string;
  /** Whether `previewUrl` may be shown in an iframe (some sites, like Play Store, refuse). */
  embeddable?: boolean;
  /** Short highlights listed in the modal. */
  features?: string[];
};

// The projects themselves live in ./projects.ts.

export const stats = [
  { value: 140, suffix: "+", label: "Projects shipped" },
  { value: 60, suffix: "+", label: "Clients worldwide" },
  { value: 18, suffix: "", label: "Design awards" },
  { value: 97, suffix: "%", label: "Client retention" },
];

export const processSteps = [
  {
    no: "01",
    title: "Discover",
    duration: "1–2 weeks",
    description:
      "We dig into your business, users and competitors through workshops and research to find the real problem worth solving.",
    deliverables: ["Stakeholder workshops", "User research", "Project roadmap"],
  },
  {
    no: "02",
    title: "Design",
    duration: "2–4 weeks",
    description:
      "From moodboards to high-fidelity prototypes. You see progress every week and test real flows with real people.",
    deliverables: ["Visual direction", "Interactive prototype", "Design system"],
  },
  {
    no: "03",
    title: "Develop",
    duration: "3–8 weeks",
    description:
      "Clean, performant, accessible code. We build in the open with staging links so nothing is a surprise.",
    deliverables: ["Frontend & backend", "CMS setup", "QA & performance"],
  },
  {
    no: "04",
    title: "Launch & Grow",
    duration: "Ongoing",
    description:
      "We launch, measure and iterate. Many clients stay on for continuous improvement and new features.",
    deliverables: ["Launch plan", "Analytics", "Ongoing support"],
  },
];

export const testimonials = [
  {
    quote:
      "Mirage didn't just redesign our website — they reshaped how we talk about ourselves. Direct bookings tripled in the first season.",
    name: "Amira Haddad",
    role: "Founder, Sahara Retreats",
  },
  {
    quote:
      "The most collaborative team we've worked with. Weekly demos, zero surprises, and an app our patients genuinely love.",
    name: "Dr. Jonas Weber",
    role: "CPO, Lumen Health",
  },
  {
    quote:
      "They understood a deeply technical product faster than some of our engineers. The launch site helped us close our Series A.",
    name: "Priya Raman",
    role: "CEO, Vanta Labs",
  },
  {
    quote:
      "Our new brand finally looks as good as our coffee tastes. Subscriptions took off within weeks of launch.",
    name: "Marcus Bell",
    role: "Co-owner, Kinfolk Roasters",
  },
];

export const budgets = ["< $10k", "$10k – 25k", "$25k – 50k", "$50k +"];
