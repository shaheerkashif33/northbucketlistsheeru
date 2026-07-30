/**
 * Home — About North Bucket List (who we are, how we work, @NorthBucketList shots).
 */
export const aboutUsContent = {
  sectionId: "about" as const,
  label: "About North Bucket List",
  title: { line1: "About", line2: "North Bucket List." },
  paragraphs: [
    "We plan trips across the north built around you — what you want, how you want to travel, and the moments you'll actually remember.",
    "From where you stay to how you get there, it's handled properly. You just show up and take it in.",
    "Trusted drivers, local hosts, and carefully chosen seasons. Flexible itineraries, no rush.",
  ] as const,
  onEveryTrip: "At North Bucket List, every trip is designed to be real, memorable, and transformative.",
  card: {
    kicker: "Our promise",
  },
  pillars: ["Real", "Memorable", "Transformative"] as const,
  /** Shots from `public/images/NorthBucketList_insta/` (Instagram). */
  instaGallery: [
    {
      src: "/images/NorthBucketList_insta/670952786_18086920208594883_4169659924015264520_n..jpg",
      alt: "North Pakistan on the road — NorthBucket List on Instagram",
    },
    {
      src: "/images/NorthBucketList_insta/671218476_18086920145594883_5626715084941354161_n..jpg",
      alt: "High valleys and travel moments — NorthBucket List on Instagram",
    },
    {
      src: "/images/NorthBucketList_insta/671828067_18087146342594883_2549290888166757464_n..jpg",
      alt: "Northern Pakistan landscape — NorthBucket List on Instagram",
    },
    {
      src: "/images/NorthBucketList_insta/671832889_18087146234594883_9148695822104825913_n..jpg",
      alt: "Skardu and road days — NorthBucket List on Instagram",
    },
    {
      src: "/images/NorthBucketList_insta/672970774_18087146273594883_2758432454622951770_n..jpg",
      alt: "Karakoram and team on the trail — NorthBucket List on Instagram",
    },
  ] as const,
} as const;
