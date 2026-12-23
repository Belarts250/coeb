export type PublicationCategory =
  | "Peer Reviewed Publications"
  | "Newsletters"
  | "Reports"
  | "Policy Briefs";

export type PublicationItem = {
  slug: string;
  title: string;
  category: PublicationCategory;
  year: string;
  authors: string;
  summary: string;
  highlights: string[];
};

export const publicationsList: PublicationItem[] = [
  {
    slug: "peer-reviewed-publications",
    title: "Peer Reviewed Publications",
    category: "Peer Reviewed Publications",
    year: "2017–2026",
    authors: "CoEB Research Fellows & Partner Institutions",
    summary:
      "Scientific articles published in international peer-reviewed journals covering Rwanda's biodiversity, taxonomy, ecosystem services, wetland ecology, pollination, and climate resilience.",
    highlights: [
      "Biodiversity monitoring and taxonomic cataloging across Albertine Rift ecosystems.",
      "Ecosystem restoration, agrobiodiversity, and nature-based solutions in Rwanda.",
      "Climate change impacts, soil fertility, and conservation genetics studies.",
    ],
  },
  {
    slug: "newsletters",
    title: "Newsletters — Rwanda Biodiversity Chronicle",
    category: "Newsletters",
    year: "2024–2026",
    authors: "Center of Excellence in Biodiversity and Natural Resource Management",
    summary:
      "Periodic CoEB newsletters highlighting national conservation milestones, herbarium and zoological collection updates, student training, and international collaborations.",
    highlights: [
      "Quarterly updates from the CoEB hub at the University of Rwanda-Huye campus.",
      "Features on UNESCO Category 2 Centre activities and regional outreach.",
      "Spotlights on COMBIO, Legacy Tree, and RBIS data validation workshops.",
    ],
  },
  {
    slug: "biodiversity-remnant-forests-eastern-rwanda",
    title: "Biodiversity from Remant Forests of the Eastern Rwanda",
    category: "Reports",
    year: "2024",
    authors: "CoEB Biodiversity Survey Team",
    summary:
      "Field assessment documenting plant, bird, mammal, and invertebrate diversity across remnant forest patches in Eastern Rwanda, with conservation recommendations for corridor connectivity.",
    highlights: [
      "Inventory of native tree species and threatened flora in fragmented eastern habitats.",
      "Assessment of anthropogenic pressures and community-led restoration opportunities.",
      "Baseline species occurrence records integrated into the Rwanda Biodiversity Information System (RBIS).",
    ],
  },
  {
    slug: "biodiversity-nyandungu-ecological-park-kigali",
    title: "Biodiversity from Nyandungu Ecological Park, Kigali City",
    category: "Reports",
    year: "2024",
    authors: "CoEB & Urban Wetland Research Group",
    summary:
      "Comprehensive ecological survey of restored urban wetland habitats in Nyandungu Ecological Park, evaluating biodiversity recovery and ecosystem services in Kigali City.",
    highlights: [
      "Monitoring of avian, amphibian, and aquatic macroinvertebrate recovery post-restoration.",
      "Evaluation of native wetland plant establishment and water purification functions.",
      "Guidance for urban nature-based solutions and eco-tourism management.",
    ],
  },
  {
    slug: "biodiversity-sites-restored-combio-eastern-rwanda",
    title: "Biodiversity from the Sites restored under COMBIO Project in Eastern Rwanda",
    category: "Reports",
    year: "2024",
    authors: "COMBIO Project Research Team, CoEB",
    summary:
      "Assessment of biodiversity outcomes across landscape restoration sites established under the Community Based Biodiversity Conservation (COMBIO) Project in Eastern Rwanda.",
    highlights: [
      "Comparative biodiversity metrics across restored buffer zones and agricultural landscapes.",
      "Role of native tree planting in supporting pollinators and soil health.",
      "Community participation frameworks for long-term habitat stewardship.",
    ],
  },
  {
    slug: "biodiversity-kanyegenyege-gishanda-marshlands-eastern-rwanda",
    title: "Biodiversity from Kanyegenyege and Gishanda Marshlands, Eastern Rwanda",
    category: "Reports",
    year: "2023",
    authors: "CoEB Wetland Ecology Team",
    summary:
      "Baseline biodiversity and hydrological assessment of Kanyegenyege and Gishanda marshlands, supporting sustainable wetland management and climate resilience.",
    highlights: [
      "Taxonomic checklist of marshland flora, fishes, birds, and aquatic insects.",
      "Identification of key ecological threats and seasonal water-cycle dynamics.",
      "Recommendations for balancing agriculture and wetland conservation.",
    ],
  },
  {
    slug: "biodiversity-mukura-forest-reserve-western-rwanda",
    title: "Biodiversity from Mukura Forest Reserve, Western Rwanda",
    category: "Reports",
    year: "2025",
    authors: "CoEB Albertine Rift Field Team",
    summary:
      "Multi-taxa survey of plants, birds, mammals, and aquatic life in Mukura Forest Reserve, one of Rwanda's critical high-altitude Albertine Rift biodiversity hotspots.",
    highlights: [
      "Documentation of Albertine Rift endemic and conservation-priority species.",
      "Habitat condition mapping to support Mukura–Gishwati landscape connectivity.",
      "Specimen deposits to the National Herbarium of Rwanda and National Zoological Collection.",
    ],
  },
  {
    slug: "policy-briefs",
    title: "Policy Briefs",
    category: "Policy Briefs",
    year: "2022–2026",
    authors: "CoEB Science–Policy Unit",
    summary:
      "Concise, evidence-based policy briefs translating CoEB research into actionable guidance for Rwanda's National Biodiversity Strategy and Action Plan, climate adaptation, and green growth.",
    highlights: [
      "Science–policy linkages for protected area management and ecosystem restoration.",
      "Policy guidance on agrobiodiversity, pollination services, and climate-smart agriculture.",
      "Frameworks for biodiversity data sharing through RBIS.",
    ],
  },
];
