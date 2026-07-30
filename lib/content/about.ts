/**
 * About us page — story, mission, vision, values, team.
 */
export const aboutContent = {
  meta: { title: "About us" as const, description: "Our story, mission, and the people behind North Bucket List—youth travel and adventure across Pakistan." },
  hero: {
    eyebrow: "About",
    titleLines: ["Our", "story"] as [string, string],
    description: "Built to go beyond sightseeing — real growth, connection, and field time in the North.",
    image: { src: "/images/hunza.webp", alt: "Hunza high valleys" },
    cta: { label: "Get in touch", href: "/contact" as const },
  },
  /** Editorial block (light band, big sans statement, CTA) */
  statement: {
    kicker: "Building in the North",
    body: "Every season, we push a little further — higher roads, truer connection, trips that still feel like yours.",
    cta: { label: "Get in touch", href: "/contact" as const },
  },
  story: {
    kicker: "Our story",
    /** Thin top bar (left label, center code, year) */
    header: { eyebrow: "Foundation", code: "(NBL — 01)", year: "©2026" as const },
    lede: "Meaningful travel for youth, built on trust, growth, and real field time in the North.",
    title: "Our story",
    paragraphs: [
      "North Bucket List was created to redefine travel for youth in Pakistan — beyond sightseeing, toward growth, connection, and real experiences.",
    ] as const,
    highlights: ["Youth-first adventures", "Trusted operations in the North"] as const,
  },
  mission: {
    title: "Mission",
    body: "To empower youth through meaningful travel experiences that combine adventure, learning, and personal growth.",
  },
  vision: {
    title: "Vision",
    body: "To build Pakistan’s leading youth adventure platform.",
  },
  values: {
    title: "Values",
    items: ["Growth", "Community", "Adventure", "Leadership", "Authentic experiences"] as const,
  },
  /** Full-bleed image between story and team */
  breakImage: {
    src: "/images/passu.jpg" as const,
    alt: "High mountain pass — North Pakistan",
  },
  faq: {
    kicker: "FAQ",
    title: "Common questions",
    description: "Quick answers as you plan your next move upcountry.",
    items: [
      {
        q: "What makes North Bucket List different?",
        a: "We design around real connection and field learning, not just a checklist of sights.",
      },
      {
        q: "Is it okay if I've never been to the mountains?",
        a: "Yes. We build in acclimation, clear briefings, and pacing so first-timers can focus on the experience.",
      },
      {
        q: "Do I need permits or paperwork?",
        a: "Some areas need NOCs or route permits — we handle what's required before you travel.",
      },
      {
        q: "How fast do you respond?",
        a: "Within one business day, with a first-pass plan based on your dates and group size.",
      },
    ] as const,
  },
  team: {
    kicker: "Meet the team",
    foundersTitle: "Team",
    /** Photos only in the UI; `name` is for image alt / accessibility. */
    members: [
      { name: "Abdullah Khawaja", image: "/images/team/khwaja.jpg" },
      { name: "Tania Ahmed", image: "/images/team/tania.jpg" },
      { name: "Hashir", image: "/images/team/Hashir.jpg" },
      { name: "Shaheer", image: "/images/team/shaheer.jpg" },
    ] as const,
  },
} as const;
