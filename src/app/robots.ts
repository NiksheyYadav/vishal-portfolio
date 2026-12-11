import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Search and AI crawlers are welcome. The resume files contain a phone number, so they stay out of indexes.
const keepOut = ["/resume.pdf", "/resume-preview.webp"];
const aiBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: keepOut },
      ...aiBots.map((userAgent) => ({ userAgent, allow: "/", disallow: keepOut })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
