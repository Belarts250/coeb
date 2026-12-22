export type NewsArticle = {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "coeb-newsletter-rwanda-biodiversity-chronicle",
    date: "August 2025",
    category: "Announcement",
    title: "CoEB Newsletter: Rwanda Biodiversity Chronicle",
    excerpt:
      "Read the latest edition covering national conservation plans, zoological collections and international collaborations.",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Tree canopy and greenery in a natural landscape",
  },
  {
    slug: "workshop-validate-rwanda-biodiversity-records",
    date: "2025",
    category: "Research",
    title: "Workshop to Validate Rwanda's Biodiversity Records",
    excerpt:
      "Scientists gathered to review and standardise biodiversity data for the Rwanda Biodiversity Information System (RBIS).",
    image:
      "https://images.unsplash.com/photo-1559825481-12a05cc00344?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "A lake and forest landscape in Rwanda",
  },
  {
    slug: "biodiversity-assessment-mukura-forest-reserve",
    date: "2025",
    category: "Field Work",
    title: "Biodiversity Assessment of Mukura Forest Reserve",
    excerpt:
      "A comprehensive survey of plants, birds, mammals and aquatic life in one of Rwanda's key Albertine Rift hotspots.",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "A forest with sunlight filtering through the trees",
  },
];
