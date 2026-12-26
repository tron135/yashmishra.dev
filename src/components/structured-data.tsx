import { siteConfig, siteEntityIds } from "@/lib/site-config";

export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteEntityIds.website,
        name: siteConfig.siteName,
        url: siteConfig.url,
        inLanguage: siteConfig.language,
        publisher: { "@id": siteEntityIds.person },
      },
      {
        "@type": "ProfilePage",
        "@id": siteEntityIds.profilePage,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": siteEntityIds.website },
        mainEntity: { "@id": siteEntityIds.person },
      },
      {
        "@type": "Person",
        "@id": siteEntityIds.person,
        name: siteConfig.personName,
        url: siteConfig.url,
        jobTitle: siteConfig.jobTitle,
        worksFor: {
          "@type": "Organization",
          name: siteConfig.employer,
        },
        homeLocation: {
          "@type": "Country",
          name: siteConfig.country,
          identifier: siteConfig.countryCode,
        },
        sameAs: [
          siteConfig.socialProfiles.linkedIn,
          siteConfig.socialProfiles.github,
        ],
      },
    ],
  };

  const serializedData = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedData }}
    />
  );
}