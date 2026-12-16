import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "framerusercontent.com" },
      { protocol: "https", hostname: "api.bedouintrails.com" },
    ],
  },
  sassOptions: {
    includePaths: ["./styles"],
  },
  redirects: async () => [
    // ── Renamed page: djara-cave → jara-cave ────────────────────────────
    {
      source: "/:locale/djara-cave",
      destination: "/:locale/jara-cave",
      permanent: true,
    },
    // No-locale djara-cave (caught by middleware but explicit is faster)
    {
      source: "/djara-cave",
      destination: "/en/jara-cave",
      permanent: true,
    },

    // ── Old ID-based journey URLs ────────────────────────────────────────
    { source: "/journeys/:id(\\d+)/:slug", destination: "/en/journeys/:slug", permanent: true },
    { source: "/:locale/journeys/:id(\\d+)/:slug", destination: "/:locale/journeys/:slug", permanent: true },

    // ── Old /cardpage URLs ───────────────────────────────────────────────
    { source: "/cardpage/:id", destination: "/en/journeys", permanent: true },

    // ── Old Framer ?article=ID blog URLs — mapped to equivalent guide pages ─
    // Original Framer slugs (white-desert-egypt-ultimate-guide, etc.) never
    // existed in the current DB, so the old destinations were 301→404 chains.
    // Each article ID now points to the nearest static guide page.
    // No-locale variants (caught here before middleware adds /en/)
    { source: "/blogs", has: [{ type: "query", key: "article", value: "3"  }], destination: "/en/white-desert-egypt",              permanent: true },
    { source: "/blogs", has: [{ type: "query", key: "article", value: "4"  }], destination: "/en/bahariya-oasis",                  permanent: true },
    { source: "/blogs", has: [{ type: "query", key: "article", value: "6"  }], destination: "/en/white-desert-camping",            permanent: true },
    { source: "/blogs", has: [{ type: "query", key: "article", value: "7"  }], destination: "/en/what-to-pack-white-desert",       permanent: true },
    { source: "/blogs", has: [{ type: "query", key: "article", value: "8"  }], destination: "/en/best-time-to-visit-white-desert", permanent: true },
    { source: "/blogs", has: [{ type: "query", key: "article", value: "10" }], destination: "/en/egypt-safari-tours",              permanent: true },
    // Locale-prefixed variants
    { source: "/:locale/blogs", has: [{ type: "query", key: "article", value: "3"  }], destination: "/:locale/white-desert-egypt",              permanent: true },
    { source: "/:locale/blogs", has: [{ type: "query", key: "article", value: "4"  }], destination: "/:locale/bahariya-oasis",                  permanent: true },
    { source: "/:locale/blogs", has: [{ type: "query", key: "article", value: "6"  }], destination: "/:locale/white-desert-camping",            permanent: true },
    { source: "/:locale/blogs", has: [{ type: "query", key: "article", value: "7"  }], destination: "/:locale/what-to-pack-white-desert",       permanent: true },
    { source: "/:locale/blogs", has: [{ type: "query", key: "article", value: "8"  }], destination: "/:locale/best-time-to-visit-white-desert", permanent: true },
    { source: "/:locale/blogs", has: [{ type: "query", key: "article", value: "10" }], destination: "/:locale/egypt-safari-tours",              permanent: true },

    // ── No-locale generic redirects (add /en/ prefix) ────────────────────
    { source: "/journeys/:slug", destination: "/en/journeys/:slug", permanent: true },
    { source: "/blogs/:slug", destination: "/en/blogs/:slug", permanent: true },

    // ── Dead Framer journey slugs — redirect to best matching active trip ─
    { source: "/:locale/journeys/8-days-7-nights-ancient-desert-trails-hiking-camel-trekking", destination: "/:locale/journeys/8-days-hiking-program", permanent: true },
    { source: "/:locale/journeys/3-days-2-nights-black-and-white-desert-classic-camping", destination: "/:locale/journeys/3-days-black-and-white-desert-camp", permanent: true },
    // Framer numeric-suffix URL (ID appended to slug)
    { source: "/:locale/journeys/2-days--1-night-white--black-desert-camping-adventure-1787237760724", destination: "/:locale/journeys/2-days-black-white-desert-camping", permanent: true },
    { source: "/:locale/journeys/two-nights-camping-in-the-black-and-white-desert", destination: "/:locale/journeys/2-days-black-white-desert-camping", permanent: true },
    { source: "/:locale/journeys/3-nights-and-4-days-in-siwa-oasis", destination: "/:locale/journeys/4-days-siwa-oasis-desert-culture-tour", permanent: true },
    { source: "/:locale/journeys/black-and-white-desert-and-jar-cave", destination: "/:locale/journeys/3-days-black-and-white-desert-jara-cave-camp", permanent: true },
    { source: "/:locale/journeys/3-nights-in-the-black-and-white-desert-and-khara-cave", destination: "/:locale/journeys/3-days-black-and-white-desert-jara-cave-camp", permanent: true },
    { source: "/:locale/journeys/siwa-oasis-3-days-2-nights", destination: "/:locale/journeys/3-days-siwa-oasis-program", permanent: true },
    { source: "/:locale/journeys/2-day-1-night-program-in-fayoum-oasis", destination: "/:locale/journeys/2-days-fayoum-oasis-program", permanent: true },
    { source: "/:locale/journeys/3-days-2-nights-black-and-white-desert-bahariya-oasis-tour", destination: "/:locale/journeys/3-days-black-white-desert-bahariya-oasis-program", permanent: true },
    { source: "/:locale/journeys/13-days-12-nights-complete-oases-deserts-pyramids-expedition", destination: "/:locale/journeys/13-days-grand-egypt-desert-oases-journey", permanent: true },

    // ── Renamed: 7-days → 8-days Egypt Adventure Journey ────────────────
    { source: "/:locale/journeys/7-days-egypt-adventure-journey", destination: "/:locale/journeys/8-days-egypt-adventure-journey", permanent: true },
    { source: "/journeys/7-days-egypt-adventure-journey", destination: "/en/journeys/8-days-egypt-adventure-journey", permanent: true },

    // ── Old/renamed journey slugs → best matching active trip ─────────────
    { source: "/:locale/journeys/2-days-1-night-fayoum-oasis-program", destination: "/:locale/journeys/2-days-fayoum-oasis-program", permanent: true },
    { source: "/:locale/journeys/4-days-3-nights-siwa-oasis-program", destination: "/:locale/journeys/4-days-siwa-oasis-desert-culture-tour", permanent: true },
    { source: "/:locale/journeys/5-days-hiking-with-camels-program", destination: "/:locale/journeys/5-days-hiking-program", permanent: true },
    { source: "/:locale/journeys/4-days-3-nights-black-white-desert-fayoum-oasis", destination: "/:locale/journeys/4-days-black-and-white-desert-fayoum-oasis-program", permanent: true },
    { source: "/:locale/journeys/3-days-2-nights-black-and-white-desert-jara-cave", destination: "/:locale/journeys/3-days-black-and-white-desert-jara-cave-camp", permanent: true },
    { source: "/:locale/journeys/5-days-4-nights-silence-of-the-desert-hiking-and-camel-trek", destination: "/:locale/journeys/5-days-hiking-program", permanent: true },

    // ── No-locale journey catch-alls (supplement existing :slug rule) ──
    { source: "/journeys/:id(\\d+)/:slug*", destination: "/en/journeys", permanent: true },

    // ── /blogs listing → /articles (blogs detail pages /blogs/:slug stay) ─
    { source: "/:locale/blogs", destination: "/:locale/articles", permanent: true },
    { source: "/blogs", destination: "/en/articles", permanent: true },
  ],
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=(), payment=()" },
        { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
      ],
    },
    {
      source: "/img/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=2592000, immutable" },
      ],
    },
    {
      source: "/fonts/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
  ],
};

export default withNextIntl(nextConfig);
