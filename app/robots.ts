import type { MetadataRoute } from "next";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com").replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/auth", "/api", "/*/book", "/*/profile", "/*/my-journeys", "/_next/static/"],
      },
      // Explicitly allow major AI crawlers — signals GEO-readiness and
      // ensures AI answer engines (ChatGPT, Perplexity, Gemini, Claude) can
      // index the full site content.
      {
        userAgent: [
          "GPTBot",             // OpenAI ChatGPT training
          "ChatGPT-User",       // OpenAI real-time browsing
          "OAI-SearchBot",      // OpenAI search indexing
          "anthropic-ai",       // Anthropic Claude training
          "ClaudeBot",          // Anthropic Claude browsing
          "Claude-SearchBot",   // Anthropic Claude search indexing
          "PerplexityBot",      // Perplexity AI
          "Googlebot-Extended", // Google Gemini / AI Overviews extended
          "Applebot-Extended",  // Apple Siri / Spotlight AI
          "YouBot",             // You.com AI
          "Amazonbot",          // Amazon Alexa AI
          "cohere-ai",          // Cohere AI
        ],
        allow: "/",
        disallow: ["/admin", "/auth", "/api"],
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`],
  };
}
