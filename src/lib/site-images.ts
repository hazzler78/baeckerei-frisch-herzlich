/** Local assets in /public — avoids remote fetch failures on Vercel Image Optimization */
export const SITE_IMAGES = {
  hero: "/images/hero-bread.jpg",
  specials: {
    /** Unsplash (free): Joanna Stolowicz — unsplash.com/photos/y7x_TQO5XP0 */
    landbrot: "/images/special-landbrot.jpg",
    croissant: "/images/special-croissant.jpg",
    gebaeck: "/images/special-gebaeck.jpg",
    vollkorn: "/images/special-vollkorn.jpg",
  },
} as const;
