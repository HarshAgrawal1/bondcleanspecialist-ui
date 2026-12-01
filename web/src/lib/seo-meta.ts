import type { Metadata } from "next";
import { PHONE } from "./data";

export type PageSeo = {
  title: string;
  description: string;
  keywords: string[];
};

/**
 * Meta titles, descriptions and keywords supplied in "Bond Clean SEO Meta tags.xlsx".
 * Keyed by site path. Titles are used exactly as supplied.
 */
export const PAGE_SEO: Record<string, PageSeo> = {
  "/": {
    title: "Professional Bond Cleaning Services Brisbane & Gold Coast",
    description: `Professional bond cleaning & end of lease cleaning in Brisbane and the Gold Coast. Guaranteed reclean included. Call ${PHONE} for a free quote.`,
    keywords: [
      "bond cleaning Brisbane",
      "end of lease cleaning",
      "bond cleaners",
      "vacate cleaning",
      "move out cleaning",
      "bond cleaning Gold Coast",
      "real estate standard cleaning",
      "carpet steam cleaning",
      "oven cleaning",
      "bond cleaning quote",
    ],
  },
  "/services": {
    title: "Our Cleaning Services Brisbane & Gold Coast | Bond Clean Specialist",
    description:
      "Detailed bond cleaning & end of lease cleaning in Brisbane and the Gold Coast. Kitchens, bathrooms & oven covered. Reclean guarantee. Free quote.",
    keywords: [
      "cleaning services Brisbane",
      "bond cleaning",
      "carpet steam cleaning",
      "spring cleaning",
      "oven and BBQ cleaning",
      "Airbnb cleaning",
      "deep cleaning",
      "upholstery cleaning",
      "pressure washing",
      "office cleaning",
      "gym cleaning",
      "commercial cleaning Gold Coast",
    ],
  },
  "/services/bond-cleaning": {
    title: "Bond Cleaning Brisbane & Gold Coast | End of Lease Cleaners",
    description:
      "Moving out? Leave the scrubbing to us! Get detailed end of lease cleaning across Brisbane and the Gold Coast, with reclean support. Request a free quote!",
    keywords: [
      "bond cleaning Brisbane",
      "end of lease cleaning",
      "bond cleaners",
      "bond cleaning Gold Coast",
      "vacate cleaning",
      "move out cleaning",
      "rental property cleaning",
    ],
  },
  "/services/carpet-steam-cleaning": {
    title: "Carpet Steam Cleaning Brisbane & Gold Coast | Expert Cleaners",
    description:
      "Tired of dull, stained carpets? Bring back a fresher feel with professional carpet steam cleaning for homes, rentals and offices. Get a free quote today!",
    keywords: [
      "carpet steam cleaning",
      "carpet cleaning Brisbane",
      "rental carpet cleaning",
      "carpet stain removal Brisbane",
      "office carpet cleaning",
      "Airbnb carpet cleaning",
    ],
  },
  "/services/spring-cleaning": {
    title: "Professional Spring Cleaning Brisbane & Gold Coast | Get a Quote",
    description:
      "Book professional spring cleaning in Brisbane and the Gold Coast. Flexible hourly cleaning for kitchens, bathrooms, bedrooms and living areas. Get a free quote!",
    keywords: [
      "spring cleaning",
      "spring cleaning services",
      "professional spring cleaning",
      "spring cleaners Brisbane",
      "deep house cleaning",
      "residential cleaning services",
      "home spring cleaning",
      "local spring cleaners",
    ],
  },
  "/services/oven-bbq-cleaning": {
    title: "Oven & BBQ Cleaning Brisbane & Gold Coast | Remove Built-Up Grease",
    description:
      "Get professional oven and BBQ cleaning in Brisbane and the Gold Coast. Remove baked-on grease, grime and carbon build-up. Book your cleaning today!",
    keywords: [
      "oven cleaning",
      "BBQ cleaning",
      "professional oven cleaning",
      "oven and BBQ cleaning services",
      "oven degreasing",
      "BBQ degreasing",
      "oven deep cleaning",
      "residential oven cleaning",
    ],
  },
  "/services/airbnb-cleaning": {
    title: "Airbnb Cleaning Brisbane & Gold Coast | Guest-Ready Spaces",
    description:
      "Every guest deserves a spotless welcome! Keep your Airbnb rental fresh and guest-ready with professional turnover cleaning across Brisbane and the Gold Coast.",
    keywords: [
      "Airbnb cleaning",
      "Airbnb cleaners Brisbane",
      "Airbnb property cleaning",
      "guest turnover cleaning",
      "Airbnb housekeeping services",
      "professional Airbnb cleaning services",
    ],
  },
  "/services/deep-cleaning": {
    title: "Deep Cleaning Brisbane & Gold Coast | Detailed House Cleaning",
    description:
      "Get professional deep cleaning services in Brisbane and the Gold Coast. Enjoy a spotless home with thorough kitchen, bathroom and residential cleaning. Get a free quote!",
    keywords: [
      "deep cleaning",
      "deep cleaning Brisbane",
      "professional deep cleaners",
      "house deep cleaning",
      "residential deep cleaning",
      "deep house cleaning",
      "kitchen deep cleaning",
      "bathroom deep cleaning",
      "home cleaning services",
      "deep cleaning specialists",
      "detailed house cleaning",
    ],
  },
  "/services/builder-cleaning": {
    title: "Builder Cleaning Brisbane & Gold Coast | Post Construction Clean",
    description:
      "Need professional builder cleaning in Brisbane or the Gold Coast? We remove post-construction dust and building residue to prepare properties for handover. Get a free quote!",
    keywords: [
      "builder cleaning Brisbane",
      "builder cleaning Gold Coast",
      "post construction cleaning",
      "new build cleaning",
      "construction site cleaning",
      "building handover cleaning",
      "professional builders cleaners",
    ],
  },
  "/services/upholstery-cleaning": {
    title: "Professional Upholstery Cleaning Brisbane & Gold Coast | Get a Quote",
    description:
      "Your favourite furniture deserves a refresh! Remove accumulated dirt and freshen up suitable fabric upholstery with professional cleaning across Brisbane and the Gold Coast.",
    keywords: [
      "upholstery cleaning",
      "sofa cleaning Brisbane",
      "couch cleaning",
      "sofa cleaning Gold Coast",
      "professional upholstery cleaners",
      "fabric sofa cleaning",
      "furniture upholstery cleaning",
      "upholstery stain removal",
      "upholstery deep cleaning",
      "residential upholstery cleaning",
    ],
  },
  "/services/pressure-washing": {
    title: "Pressure Washing Brisbane & Gold Coast | Outdoor Surface Cleaning",
    description:
      "Need professional pressure washing in Brisbane or the Gold Coast? Remove dirt, grime and build-up from driveways, pathways, concrete and patios. Get a free quote!",
    keywords: [
      "pressure washing",
      "pressure cleaning",
      "driveway pressure cleaning",
      "driveway cleaning Brisbane",
      "concrete pressure washing",
      "patio pressure cleaning",
      "outdoor surface cleaning",
      "pathway cleaning",
      "professional pressure washing services",
      "residential pressure cleaning",
      "exterior cleaning services",
      "affordable pressure washing",
    ],
  },
  "/services/gym-cleaning": {
    title: "Gym Cleaning Brisbane & Gold Coast | Professional Gym Cleaners",
    description:
      "A cleaner gym creates a better workout experience! Keep equipment, floors, bathrooms and shared spaces fresh with professional gym cleaning services.",
    keywords: [
      "gym cleaning Brisbane",
      "gym cleaning Gold Coast",
      "gym cleaners",
      "fitness centre cleaning",
      "commercial gym cleaning",
      "fitness facility cleaning",
      "professional gym cleaners",
      "gym equipment cleaning",
      "sports facility cleaning",
    ],
  },
  "/services/office-cleaning": {
    title: "Office Cleaning Brisbane & Gold Coast | Commercial Cleaners",
    description:
      "Give your team a cleaner place to work! Get reliable office cleaning for workstations, meeting rooms, kitchens and bathrooms across Brisbane and the Gold Coast.",
    keywords: [
      "office cleaning Brisbane",
      "office cleaning Gold Coast",
      "office cleaners",
      "commercial cleaning",
      "workplace cleaning services",
      "corporate office cleaning",
      "professional office cleaners",
      "office cleaning company",
      "business cleaning services",
    ],
  },
  "/services/hospitality-cleaning": {
    title: "Hospitality Cleaning Brisbane & Gold Coast | Pub & Restaurant Cleaners",
    description:
      "Keep your venue looking its best before the next service! Professional pub, restaurant, cafe and hospitality cleaning across Brisbane and the Gold Coast.",
    keywords: [
      "hospitality cleaning",
      "pub cleaning",
      "restaurant cleaning",
      "hospitality cleaners",
      "commercial kitchen cleaning",
      "cafe cleaning services",
      "bar cleaning services",
      "pub cleaners",
      "restaurant cleaners",
    ],
  },
  "/services/retail-store-cleaning": {
    title: "Retail Store Cleaning Brisbane & Gold Coast | Commercial Cleaning",
    description:
      "First impressions matter! Keep your shop floors, counters, fitting rooms and customer spaces looking clean and welcoming with professional retail cleaning.",
    keywords: [
      "retail store cleaning",
      "retail cleaning services",
      "shop cleaning Brisbane",
      "retail cleaners Gold Coast",
      "commercial retail cleaning",
      "shopping centre cleaning",
      "showroom cleaning services",
      "shop cleaners",
      "retail property cleaning",
    ],
  },
  "/services/pest-control": {
    title: "Pest Control & Flea Treatment Brisbane & Gold Coast",
    description:
      "Dealing with fleas or unwanted pests? Get professional pest control and flea treatment for homes and rental properties across Brisbane and the Gold Coast.",
    keywords: [
      "pest control Brisbane",
      "flea treatment Brisbane",
      "pest control Gold Coast",
      "flea treatment Gold Coast",
      "end of lease pest control",
      "rental property flea treatment",
      "residential pest treatment",
      "flea removal services",
      "pest treatment services",
    ],
  },
  "/areas": {
    title: "Our Cleaning Service Areas Brisbane & Gold Coast | Bond Clean Specialist",
    description:
      "Looking for professional cleaners in Brisbane or the Gold Coast? Explore our service areas for bond, end-of-lease and residential cleaning. Get a free quote today!",
    keywords: ["Cleaning Services Brisbane", "Cleaning Services Gold Coast"],
  },
  "/prices": {
    title: "Bond Cleaning Prices Brisbane & Gold Coast | Get a Free Quote",
    description:
      "Wondering how much bond cleaning costs? Explore our starting prices for studio, 1, 2 and 3-bedroom properties across Brisbane and the Gold Coast. Get your quote!",
    keywords: [
      "bond cleaning prices",
      "end of lease cleaning prices",
      "end of lease cleaning cost",
      "bond cleaners pricing",
      "bond cleaning rates",
      "vacate cleaning prices",
      "move out cleaning prices",
      "apartment bond cleaning prices",
      "house bond cleaning costs",
    ],
  },
  "/how-to-prepare": {
    title: "How to Prepare for Bond Cleaning | Moving Out Cleaning Checklist",
    description:
      "Moving out soon? Make your bond clean easier with our practical preparation tips and moving-out checklist. Know what to organise before your cleaners arrive!",
    keywords: [
      "how to prepare for a bond clean",
      "bond cleaning preparation checklist",
      "end of lease cleaning preparation",
      "bond cleaner checklist",
      "spring cleaning preparation",
      "bond cleaning Brisbane",
    ],
  },
  "/about": {
    title: "About Bond Clean Specialist | Trusted Local Cleaning Team",
    description:
      "Meet Bond Clean Specialist, your local cleaning team in Brisbane and the Gold Coast. Discover our professional cleaning services, attention to detail and reliable support.",
    keywords: [
      "Bond Clean Specialist",
      "professional cleaning company Brisbane",
      "local cleaning company Gold Coast",
    ],
  },
  "/contact": {
    title: "Contact Bond Clean Specialist Gold Coast | Get a Free Cleaning Quote",
    description:
      "Need professional cleaning? Contact Bond Clean Specialist for bond, residential and commercial cleaning across Brisbane and the Gold Coast. Request your free quote!",
    keywords: [
      "cleaning quote Brisbane",
      "bond cleaning quote Gold Coast",
      "contact bond cleaners Brisbane",
    ],
  },
  "/about/blog": {
    title: "Cleaning Tips & Guides | Bond Cleaning & Home Cleaning Advice",
    description:
      "Looking for smarter ways to keep your property clean? Explore practical bond cleaning tips, moving-out checklists and expert home cleaning advice.",
    keywords: [
      "cleaning tips",
      "bond cleaning tips",
      "home cleaning tips",
      "Bond cleaning blogs",
      "Bond Cleaning Guide",
    ],
  },
  "/areas/ashmore": {
    title: "Bond Cleaning Ashmore | Professional Cleaners Gold Coast",
    description:
      "Looking for bond cleaning in Ashmore? Get professional end-of-lease, spring and carpet cleaning with clear quotes and reliable service. Request a free quote today!",
    keywords: [
      "bond cleaning Ashmore",
      "bond cleaners",
      "end of lease cleaning Ashmore",
      "bond cleaning Gold Coast",
      "professional cleaners Ashmore",
      "spring cleaning Ashmore",
      "carpet cleaning Ashmore",
      "oven cleaning Ashmore",
      "move out cleaning Ashmore",
    ],
  },
  "/areas/broadbeach": {
    title: "Bond Cleaning Broadbeach | End of Lease Cleaners",
    description:
      "Looking for bond cleaning in Broadbeach? Get professional end-of-lease, spring and carpet cleaning with clear quotes and reliable reclean support. Request a free quote!",
    keywords: [
      "bond cleaning Broadbeach",
      "bond cleaners Broadbeach",
      "end of lease cleaning",
      "bond cleaning Gold Coast",
      "professional cleaners",
      "cleaning services",
      "spring cleaning",
      "carpet cleaning",
      "oven cleaning",
      "move out cleaning",
    ],
  },
  "/areas/carrara": {
    title: "Cleaning Services Carrara | End of Lease & Home Cleaning Gold Coast",
    description:
      "Looking for professional cleaning in Carrara? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable local cleaners. Get a free quote!",
    keywords: [
      "cleaning services Carrara",
      "end of lease cleaning Carrara",
      "house cleaning Carrara",
      "professional cleaners Carrara",
      "spring cleaning Carrara",
      "carpet steam cleaning Carrara",
      "oven cleaning Carrara",
      "residential cleaning Carrara",
      "commercial cleaning Carrara",
      "move out cleaning Carrara",
    ],
  },
  "/areas/coombabah": {
    title: "Cleaning Services Coombabah | Local Professional Cleaners",
    description:
      "Need professional cleaning in Coombabah? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable local cleaners. Get a free quote today!",
    keywords: [
      "cleaning services Coombabah",
      "professional cleaners",
      "end of lease cleaning",
      "house cleaning",
      "spring cleaning",
      "carpet steam cleaning",
      "residential cleaning",
      "commercial cleaning",
      "move out cleaning",
    ],
  },
  "/areas/elanora": {
    title: "Cleaning Services Elanora | Professional Local Cleaners",
    description:
      "Looking for professional cleaning in Elanora? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable service. Get a free quote today!",
    keywords: [
      "cleaning services Elanora",
      "professional cleaners",
      "end of lease cleaning",
      "house cleaning",
      "spring cleaning",
      "carpet steam cleaning",
      "oven cleaning",
      "residential cleaning",
      "commercial cleaning",
      "move out cleaning",
    ],
  },
  "/areas/hope-island": {
    title: "Cleaning Services Hope Island | Professional Local Cleaners",
    description:
      "Looking for professional cleaners in Hope Island? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable service. Get a free quote today!",
    keywords: [
      "cleaning services Hope Island",
      "professional cleaners Hope Island",
      "end of lease cleaning Hope Island",
      "house cleaning Hope Island",
      "spring cleaning",
    ],
  },
  "/areas/main-beach": {
    title: "Cleaning Services Main Beach | Professional Local Cleaners",
    description:
      "Looking for professional cleaners in Main Beach? Book end-of-lease, apartment, spring and carpet cleaning with clear quotes and reliable service. Get a free quote today!",
    keywords: [
      "cleaning services",
      "professional cleaners",
      "end of lease cleaning",
      "apartment cleaning",
      "house cleaning",
      "spring cleaning",
      "carpet steam cleaning",
      "oven cleaning",
      "residential cleaning",
      "commercial cleaning",
    ],
  },
  "/areas/mermaid-waters": {
    title: "Cleaning Services Mermaid Waters | Local Cleaning Experts",
    description:
      "Looking for professional cleaners in Mermaid Waters? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable local service. Get a free quote!",
    keywords: [
      "cleaning services",
      "professional cleaners",
      "end of lease cleaning",
      "house cleaning",
      "spring cleaning",
      "carpet steam cleaning",
      "oven cleaning",
      "residential cleaning",
      "commercial cleaning",
      "move out cleaning",
    ],
  },
  "/areas/nerang": {
    title: "Cleaning Services Nerang | Professional Local Cleaners",
    description:
      "Looking for professional cleaners in Nerang? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable local service. Get a free quote today!",
    keywords: [
      "cleaning services",
      "hire professional cleaners",
      "end of lease cleaning",
      "house cleaning",
      "spring cleaning",
      "carpet steam cleaning",
      "oven cleaning",
      "residential cleaning",
      "commercial cleaning",
      "move out cleaning",
    ],
  },
  "/areas/oxenford": {
    title: "Cleaning Services Oxenford | Professional Local Cleaners",
    description:
      "Looking for professional cleaners in Oxenford? Book end-of-lease, spring, carpet and oven cleaning with clear quotes and reliable service. Get a free quote today!",
    keywords: [
      "cleaning services",
      "professional cleaners",
      "end of lease cleaning",
      "house cleaning",
      "spring cleaning",
      "carpet steam cleaning",
      "oven cleaning",
      "residential cleaning",
      "commercial cleaning",
      "move out cleaning",
    ],
  },
};

/** Returns the supplied SEO entry for a path, or undefined when the sheet has none. */
export function getPageSeo(path: string): PageSeo | undefined {
  return PAGE_SEO[path];
}

/** Next.js metadata (title, description, keywords) for a path listed in PAGE_SEO. */
export function pageMetadata(path: string): Metadata {
  const seo = PAGE_SEO[path];
  if (!seo) throw new Error(`No SEO entry for path: ${path}`);
  return { title: seo.title, description: seo.description, keywords: seo.keywords };
}
