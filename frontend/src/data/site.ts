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
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  services: string[];
  /** Visual theme for the generated artwork. Swap for `image` once you have real screenshots. */
  art: {
    from: string;
    to: string;
    accent: string;
    ink: string;
    variant: "dunes" | "orbs" | "grid" | "bars" | "waves" | "blocks";
  };
  /** Optional path to a real screenshot in /public, e.g. "/work/aurora.jpg" */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "sahara-retreats",
    title: "Sahara Retreats",
    client: "Sahara Retreats Ltd.",
    category: "Brand · Website",
    year: 2026,
    summary: "A storytelling booking site for luxury desert camps, built around parallax journeys.",
    challenge:
      "Bookings relied on third-party portals and the brand felt generic next to competitors charging half the price.",
    solution:
      "We rebuilt the identity around the golden hour and designed an immersive, parallax-led site with a direct booking flow.",
    results: [
      { value: "+212%", label: "Direct bookings" },
      { value: "3.4×", label: "Time on site" },
      { value: "0.9s", label: "Largest paint" },
    ],
    services: ["Brand identity", "Web design", "Development"],
    art: { from: "#f7b27a", to: "#c8622e", accent: "#fff1e0", ink: "#3b1a0b", variant: "dunes" },
  },
  {
    slug: "lumen-health",
    title: "Lumen Health",
    client: "Lumen Health Inc.",
    category: "Product · Mobile App",
    year: 2025,
    summary: "A calm, clinical-grade companion app helping 80k patients manage chronic care.",
    challenge:
      "Patients were dropping off within a week — the old app felt like paperwork, not support.",
    solution:
      "A research-led redesign with daily micro-check-ins, gentle motion and a care-team chat built in.",
    results: [
      { value: "64%", label: "30-day retention" },
      { value: "4.8★", label: "App Store rating" },
      { value: "80k", label: "Active patients" },
    ],
    services: ["UX research", "Product design", "React Native"],
    art: { from: "#c9ecef", to: "#6cc3cf", accent: "#ffffff", ink: "#0d3439", variant: "orbs" },
  },
  {
    slug: "vanta-labs",
    title: "Vanta Labs",
    client: "Vanta Labs",
    category: "SaaS · Web Platform",
    year: 2025,
    summary: "Developer-first analytics dashboard and marketing site for an AI infrastructure startup.",
    challenge:
      "A powerful product hidden behind a confusing interface and a site that didn't explain it.",
    solution:
      "We untangled the information architecture, created a dark design system and shipped a WebGL-powered launch site.",
    results: [
      { value: "$18M", label: "Series A after launch" },
      { value: "-41%", label: "Onboarding time" },
      { value: "2×", label: "Trial sign-ups" },
    ],
    services: ["Product design", "Design system", "Next.js"],
    art: { from: "#2a2633", to: "#14121a", accent: "#b9a6ff", ink: "#ece7ff", variant: "grid" },
  },
  {
    slug: "kinfolk-coffee",
    title: "Kinfolk Coffee",
    client: "Kinfolk Roasters",
    category: "E-commerce · Brand",
    year: 2024,
    summary: "A retro-inspired rebrand and subscription storefront for a specialty roaster.",
    challenge: "Great coffee, forgettable packaging, and an online store that converted at 0.8%.",
    solution:
      "A warm, vintage-flavoured identity, illustrated packaging and a headless Shopify store with subscriptions.",
    results: [
      { value: "3.1%", label: "Conversion rate" },
      { value: "+5k", label: "Subscribers" },
      { value: "+178%", label: "Online revenue" },
    ],
    services: ["Brand identity", "Packaging", "Shopify"],
    art: { from: "#e9d6b9", to: "#b98a57", accent: "#2a1a0d", ink: "#2a1a0d", variant: "bars" },
  },
  {
    slug: "saltwater-studio",
    title: "Saltwater",
    client: "Saltwater Surf Co.",
    category: "Website · Motion",
    year: 2024,
    summary: "An editorial, video-first site for a sustainable surf brand riding a global launch.",
    challenge: "Launch a new product line in 12 markets with one site and a tiny team.",
    solution:
      "A modular CMS, cinematic scroll-driven product stories and a localisation workflow the team owns.",
    results: [
      { value: "12", label: "Markets launched" },
      { value: "+96%", label: "Organic traffic" },
      { value: "Awwwards", label: "Honorable mention" },
    ],
    services: ["Art direction", "Motion", "Headless CMS"],
    art: { from: "#bfe3d6", to: "#3f8f86", accent: "#fef6e4", ink: "#0e2f2b", variant: "waves" },
  },
  {
    slug: "orbit-nine",
    title: "Orbit/9",
    client: "Orbit Nine Fintech",
    category: "Fintech · App & Web",
    year: 2023,
    summary: "A bold, playful banking experience for freelancers and creative teams.",
    challenge: "Make business banking feel human without losing trust.",
    solution:
      "A colourful block-based design language, clear money flows and delightful micro-interactions.",
    results: [
      { value: "250k", label: "Accounts opened" },
      { value: "+38", label: "NPS points" },
      { value: "4.9★", label: "Play Store rating" },
    ],
    services: ["Brand", "Product design", "Mobile"],
    art: { from: "#f3d9f0", to: "#d38fc8", accent: "#15120f", ink: "#2b0f28", variant: "blocks" },
  },
];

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
