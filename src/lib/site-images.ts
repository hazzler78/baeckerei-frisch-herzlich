/** Local assets in /public — avoids remote fetch failures on Vercel Image Optimization */
export const SITE_IMAGES = {
  hero: "/images/hero-bread.jpg",
  specials: {
    landbrot: "/images/special-landbrot.jpg",
    croissant: "/images/special-croissant.jpg",
    gebaeck: "/images/special-gebaeck.jpg",
    vollkorn: "/images/special-vollkorn.jpg",
  },
} as const;
