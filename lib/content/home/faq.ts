/**
 * Home — "Quick answers" mini-FAQ (shorter version of the full About FAQ).
 */
export const homeFaq = {
  kicker: "Quick answers",
  title: "What travelers ask before booking.",
  description: "Short answers as you plan your route north.",
  items: [
    {
      q: "What is NorthBucket List?",
      a: "A Pakistan-first travel operator running trips across Hunza, Skardu, and the Karakoram Highway with local teams and clear PKR budgets.",
    },
    {
      q: "Do you handle permits and paperwork?",
      a: "Yes — some routes need NOCs or permits. We line these up before you travel.",
    },
    {
      q: "Is it okay if I've never done a mountain trip?",
      a: "Yes. We build in acclimation, clear briefings, and pacing for first-timers.",
    },
    {
      q: "How do I get a quote?",
      a: "Message us with your dates and group size — we reply within one business day.",
    },
  ] as const,
} as const;
