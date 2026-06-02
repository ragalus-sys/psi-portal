export const siteConfig = {
  name: "PSI PORTAL",
  description:
    "Największa platforma dla hodowców i właścicieli psów. Profile zwierząt, hodowle, ogłoszenia i AI matching reproduktorów.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.png",
  links: {
    facebook: "https://facebook.com/psiportal",
    instagram: "https://instagram.com/psiportal",
  },
  creator: "PSI PORTAL Team",
  keywords: [
    "hodowla psów",
    "portal kynologiczny",
    "ogłoszenia hodowlane",
    "krycie psów",
    "rodowody psów",
    "szczenięta",
    "hodowcy psów",
    "FCI",
    "ZKwP",
    "psy rasowe",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
