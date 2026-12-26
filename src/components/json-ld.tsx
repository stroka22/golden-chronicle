import { siteConfig } from "@/lib/config";
import { officialSocialUrls } from "@/content/social-links";

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

export const organizationId = absoluteUrl("/#organization");
export const websiteId = absoluteUrl("/#website");

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationRef() {
  return {
    "@type": "Organization" as const,
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
  };
}

export function SiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...organizationRef(),
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/golden-chronicle-seal.png"),
        },
        sameAs: [...officialSocialUrls],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": organizationId },
      },
    ],
  };

  return <JsonLd data={data} />;
}

export function articleLd({
  title,
  description,
  path,
  reviewed,
  published,
  image,
}: {
  title: string;
  description: string;
  path: string;
  reviewed: string;
  published?: string;
  /** Post hero photo path; falls back to the site seal card. */
  image?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: published ?? reviewed,
    dateModified: reviewed,
    inLanguage: "en",
    isAccessibleForFree: true,
    image: absoluteUrl(image ?? "/opengraph-image"),
    url,
    mainEntityOfPage: url,
    author: organizationRef(),
    publisher: organizationRef(),
  };
}

export function faqLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/**
 * BreadcrumbList JSON-LD. Every ListItem, including the last, gets an absolute `item` URL,
 * so Google never reports a missing "item" field in "itemListElement".
 * `path` is required: a crumb without a URL cannot be emitted.
 */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      if (!item.path || !item.name.trim()) {
        throw new Error(`Breadcrumb position ${index + 1} needs a name and a path`);
      }
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      };
    }),
  };
}

/** BreadcrumbList for top-level hub pages that have no visible breadcrumb trail: Home, then the page. */
export function HubBreadcrumbJsonLd({ name, path }: { name: string; path: string }) {
  return (
    <JsonLd
      data={breadcrumbLd([
        { name: "Home", path: "/" },
        { name, path },
      ])}
    />
  );
}

export function webApplicationLd({
  title,
  description,
  path,
  applicationCategory,
}: {
  title: string;
  description: string;
  path: string;
  applicationCategory: "UtilitiesApplication" | "GameApplication";
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    description,
    url: absoluteUrl(path),
    applicationCategory,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: organizationRef(),
  };
}
