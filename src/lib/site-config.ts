export type SiteConfig = {
  siteName: string;
  personName: string;
  domain: string;
  url: string;
  title: string;
  description: string;
  jobTitle: string;
  employer: string;
  country: string;
  countryCode: string;
  language: string;
  openGraphLocale: string;
  contactEmail: string;
  socialProfiles: {
    linkedIn: string;
    github: string;
  };
  themeColor: string;
  socialImage: {
    width: number;
    height: number;
    alt: string;
  };
};

export const siteConfig = {
  siteName: "Yash Mishra",
  personName: "Yash Mishra",
  domain: "yashmishra.dev",
  url: "https://yashmishra.dev",
  title: "Yash Mishra | Senior Software Engineer",
  description:
    "Yash Mishra is a Senior Software Engineer at Verisure, based in the UK, with a background in full-stack development and data science, exploring applied AI.",
  jobTitle: "Senior Software Engineer",
  employer: "Verisure",
  country: "United Kingdom",
  countryCode: "GB",
  language: "en-GB",
  openGraphLocale: "en_GB",
  contactEmail: "hello@yashmishra.dev",
  socialProfiles: {
    linkedIn: "https://www.linkedin.com/in/yashmishra2804",
    github: "https://github.com/tron135",
  },
  themeColor: "#0B1120",
  socialImage: {
    width: 1200,
    height: 630,
    alt: "Yash Mishra, Senior Software Engineer. Full-Stack Development, Data Science and AI Exploration. Portfolio Coming Soon. United Kingdom.",
  },
} satisfies SiteConfig;

export const siteEntityIds = {
  website: `${siteConfig.url}/#website`,
  profilePage: `${siteConfig.url}/#profilepage`,
  person: `${siteConfig.url}/#person`,
} as const;