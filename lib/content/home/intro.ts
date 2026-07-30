/**
 * Home — post-hero intro (WHAT WE DO + columns + CTA + gallery).
 */
export const landingIntro = {
  metaLabel: "What we do",
  headline: `We plan trips across Northern Pakistan — Hunza, Skardu, and the Karakoram Highway — with real routes, real stays, and no rigid packages.`,
  cta: { href: "/contact" as const, label: "Get in touch" },
  columns: [
    {
      title: "On the road",
      body: "Trusted drivers, vetted stays, and routes built around each valley's real conditions.",
    },
    {
      title: "How we plan",
      body: "We turn your wishlist into a grounded itinerary — timed to the season and the passes.",
    },
    {
      title: "Let's build your trip",
      body: "First time or returning, we'll plan something that fits your pace. Just reach out.",
    },
  ] as const,
  /** Three images from the NorthBucketList Instagram set (`public/images/NorthBucketList_insta/`) */
  gallery: [
    {
      src: "/images/NorthBucketList_insta/670952786_18086920208594883_4169659924015264520_n..jpg",
      alt: "Hunza and Karakoram — from NorthBucket on Instagram",
    },
    {
      src: "/images/NorthBucketList_insta/671218476_18086920145594883_5626715084941354161_n..jpg",
      alt: "Northern Pakistan on the road — from NorthBucket on Instagram",
    },
    {
      src: "/images/NorthBucketList_insta/671828067_18087146342594883_2549290888166757464_n..jpg",
      alt: "Valley views and highland travel — from NorthBucket on Instagram",
    },
  ] as const,
};
