import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "@fontsource/el-messiri/400.css";
import "@fontsource/el-messiri/700.css";
import "./globals.css";
import { isRtl, type Locale } from "@/lib/i18n/config";

const GTM_ID = "GTM-N3XMRPMV";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com").replace(/\/+$/, "");

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Bedouin Trails",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/en/journeys?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: "Bedouin Trails",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` },
  image: `${SITE_URL}/img/western-desert-hero.webp`,
  description:
    "Egyptian desert safari tour company based in Giza, organizing White Desert safari tours, camel treks, desert trekking, and multi-day desert tours.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
    addressLocality: "Giza",
    addressRegion: "Giza Governorate",
  },
  geo: { "@type": "GeoCoordinates", latitude: 30.0131, longitude: 31.2089 },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+20-10-02717380",
    contactType: "reservations",
    availableLanguage: ["English", "Arabic"],
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "22:00",
  },
  priceRange: "$$",
  currenciesAccepted: "EGP, USD, EUR",
  paymentAccepted: "Cash, Credit Card",
  areaServed: [
    { "@type": "Place", name: "Egypt", sameAs: "https://en.wikipedia.org/wiki/Egypt" },
    { "@type": "Place", name: "White Desert National Park", sameAs: "https://en.wikipedia.org/wiki/White_Desert_National_Park" },
    { "@type": "Place", name: "Bahariya Oasis", sameAs: "https://en.wikipedia.org/wiki/Bahariya_Oasis" },
    { "@type": "Place", name: "Western Desert, Egypt", sameAs: "https://en.wikipedia.org/wiki/Western_Desert_(Egypt)" },
  ],
  knowsAbout: [
    { "@type": "Place", name: "Western Desert, Egypt", sameAs: "https://en.wikipedia.org/wiki/Western_Desert_(Egypt)" },
    { "@type": "Place", name: "White Desert National Park", sameAs: "https://en.wikipedia.org/wiki/White_Desert_National_Park" },
    { "@type": "Place", name: "Bahariya Oasis", sameAs: "https://en.wikipedia.org/wiki/Bahariya_Oasis" },
    { "@type": "Place", name: "Siwa Oasis", sameAs: "https://en.wikipedia.org/wiki/Siwa_Oasis" },
    { "@type": "Place", name: "Crystal Mountain, Egypt", sameAs: "https://en.wikipedia.org/wiki/Crystal_Mountain_(Egypt)" },
    "camel trekking",
    "desert camping",
    "Sahara expeditions",
    "desert yoga retreat",
    "stargazing Egypt",
    "Jara Cave",
    "Black Desert Egypt",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Egypt Desert Safari Tours",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "TouristTrip", name: "White Desert Safari Tour" } },
      { "@type": "Offer", itemOffered: { "@type": "TouristTrip", name: "Camel Trek Egypt" } },
      { "@type": "Offer", itemOffered: { "@type": "TouristTrip", name: "Multi-Day Desert Expedition" } },
      { "@type": "Offer", itemOffered: { "@type": "TouristTrip", name: "Desert Yoga Retreat" } },
    ],
  },
  sameAs: [
    "https://www.instagram.com/bedouintrailseg",
    "https://www.facebook.com/bedouintrails",
    "https://www.tripadvisor.com/Attraction_Review-g294202-d34391404-Reviews-Bedouin_Trails-Giza_Giza_Governorate.html",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(
    (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bedouintrails.com").replace(/\/+$/, "")
  ),
  title: {
    default: "Bedouin Trails | Egyptian Western Desert Safari Tours",
    template: "%s | Bedouin Trails",
  },
  description:
    "Desert safari and tour experiences in Egypt's Western Desert and White Desert National Park.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Bedouin Trails",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bedouin Trails — Desert Safari Tours in Egypt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@bedouintrailseg",
    images: ["/og-image.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The x-next-intl-locale header is only set for public [locale] routes
  // (the proxy skips locale handling entirely for /admin). When it's absent
  // we're on an English-only route like /admin, so default to en/ltr rather
  // than the site's Arabic default — an admin dashboard has no business
  // rendering RTL.
  const headerList = await headers();
  const locale = (headerList.get("x-next-intl-locale") ?? "en") as Locale;
  const dir = isRtl(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <head>
        {/* Resource hints for performance */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
