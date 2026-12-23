import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

const privatePaths = ["/dashboard", "/auth", "/registry/preview", "/admin", "/api/admin", "/unsubscribe", "/api/newsletter"];

// Named so an operator reading robots.txt can see the crawlers this site invites.
// The * group already allows them; the named group repeats the same rules because
// some clients apply only the most specific user-agent block.
const aiAndSearchCrawlers = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
];

const publicSite = { allow: "/", disallow: privatePaths };

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...publicSite },
      { userAgent: aiAndSearchCrawlers, ...publicSite },
    ],
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
    host: siteConfig.url,
  };
}
