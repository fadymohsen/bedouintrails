import Image from "next/image";
import { Link } from "@/lib/i18n/navigation";
import { FaArrowRight, FaInstagram, FaCompass, FaBoxOpen, FaMapMarkedAlt, FaTripadvisor } from "react-icons/fa";
import { getTranslations, getLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import type { Locale } from "@/lib/i18n/config";
import { localize } from "@/lib/i18n/localized";
import { getLocalFallbackImage } from "@/lib/image-fallback";
import { mapTrapForCard } from "@/lib/mappers/trap";
import { mapBlogForHomeSection, mapFaq, mapReviewForTestimonial } from "@/lib/mappers/misc";
import SafeImage from "@/components/safe-image/safe-image";
import HeroCarousel from "@/components/carousel/hero-carousel";
import TripCarousel from "@/components/carousel/trip-carousel";
import ReviewCarousel from "@/components/carousel/review-carousel";
import FaqAccordion from "@/components/faq-accordion/faq-accordion";
import ScrollReveal from "@/components/scroll-reveal/scroll-reveal";
import styles from "@/components/home/home.module.scss";

import { SITE_URL, buildAlternates, ogLocale, ogAlternateLocales } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations();
  const locale = await getLocale();
  const title = t("meta_title_home");
  const description = t("meta_desc_home");
  const url = `${SITE_URL}/${locale}`;
  return {
    title,
    description,
    keywords: t("meta_keywords_home"),
    alternates: buildAlternates("/", locale),
    openGraph: {
      title,
      description,
      url,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      images: [`${SITE_URL}/og-image.jpg`],
    },
    twitter: {
      card: "summary_large_image" as const,
      site: "@bedouintrailseg",
      title,
      description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
  };
}

const ACTIVITY_IMAGES = [
  { key: "recreational_trips", img: "/img/camel-ride.webp" },
  { key: "safari_trips", img: "/img/quad-bike.webp" },
  { key: "parties_events", img: "/img/events.webp" },
  { key: "therapeutic_lakes", img: "/img/salt-lake.webp" },
];

const WHY_CHOOSE_ICONS = [FaCompass, FaBoxOpen, FaMapMarkedAlt];

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();

  const [traps, spotlightTrap, blogs, faqs, topReviews, trapCount, dbSliders] =
    await Promise.all([
      prisma.trap.findMany({
        where: { status: "active" },
        take: 10,
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        include: { galleries: { take: 1, orderBy: { id: "asc" } }, reviews: { where: { isApproved: true }, select: { stars: true } } },
      }),
      prisma.trap.findFirst({
        where: { status: "active" },
        orderBy: { countPeople: "desc" },
        include: { galleries: { take: 2, orderBy: { id: "asc" } } },
      }),
      prisma.blog.findMany({
        where: { isPublished: true },
        take: 2,
        orderBy: { publishedAt: "desc" },
      }),
      prisma.commonQuestion.findMany({ orderBy: { createdAt: "asc" }, take: 8 }),
      prisma.review.findMany({
        take: 6,
        where: { comment: { not: null }, isApproved: true },
        orderBy: [{ stars: "desc" }, { createdAt: "desc" }],
        include: { user: { select: { firstName: true, lastName: true, image: true } } },
      }),
      prisma.trap.count(),
      prisma.slider.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    ]);

  const fallbackSlides = [
    { image: "/img/hero-camel-safari.webp", title: t("hero_slide_1_title"), description: t("hero_slide_1_desc") },
    { image: "/img/hero-whale-valley.webp", title: t("hero_slide_2_title"), description: t("hero_slide_2_desc") },
    { image: "/img/hero-white-desert-group.webp", title: t("hero_slide_3_title"), description: t("hero_slide_3_desc") },
    { image: "/img/hero-wadi-rayan-waterfall.webp", title: t("hero_slide_4_title"), description: t("hero_slide_4_desc") },
    { image: "/img/hero-white-desert-trek.webp", title: t("hero_slide_5_title"), description: t("hero_slide_5_desc") },
    { image: "/img/hero-jara-cave.webp", title: t("hero_slide_6_title"), description: t("hero_slide_6_desc") },
    { image: "/img/hero-blue-lagoon.webp", title: t("hero_slide_7_title"), description: t("hero_slide_7_desc") },
  ];

  const heroSlides =
    dbSliders.length > 0
      ? dbSliders.map((s) => ({
          image: getLocalFallbackImage(s.image),
          title: localize(s.titleEn ?? "", s.titleAr ?? "", locale, s.titleI18n as Record<string, string> | null),
          description: localize(s.descriptionEn ?? "", s.descriptionAr ?? "", locale, s.descriptionI18n as Record<string, string> | null),
          objectPosition: s.objectPosition,
        }))
      : fallbackSlides;
  const tripCards = traps.map((trap) => {
    const rate =
      trap.reviews.length > 0
        ? Math.round((trap.reviews.reduce((sum, r) => sum + r.stars, 0) / trap.reviews.length) * 10) / 10
        : 0;
    return mapTrapForCard({ ...trap, rate }, locale);
  });
  const featuredCards = tripCards.slice(0, 3);
  const homeBlogs = blogs.map((b) => mapBlogForHomeSection(b, locale));
  const homeFaqs = faqs.map((f) => mapFaq(f, locale));
  const guestReviews = topReviews.map(mapReviewForTestimonial);
  const spotlightName = spotlightTrap
    ? localize(spotlightTrap.nameEn, spotlightTrap.nameAr, locale, spotlightTrap.nameI18n)
    : null;
  const spotlightImages = spotlightTrap?.galleries.map((g) => getLocalFallbackImage(g.image)) ?? [];

  const faqJsonLd =
    homeFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "h2", "h3"],
          },
          mainEntity: homeFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Bedouin Trails",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/img/logo.png` },
    image: `${SITE_URL}/img/western-desert-hero.webp`,
    description:
      "Egyptian desert safari tour company based in Giza, organizing White Desert safari tours, camel treks, desert trekking, and multi-day desert tours from Giza to Bahariya Oasis and the Western Desert.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressLocality: "Giza",
      addressRegion: "Giza Governorate",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.3458203,
      longitude: 28.8724705,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+20-10-02717380",
      contactType: "reservations",
      availableLanguage: ["English", "Arabic"],
    },
    inLanguage: locale,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "22:00",
      },
    ],
    priceRange: "$$",
    currenciesAccepted: "EGP, USD, EUR",
    paymentAccepted: "Cash, Credit Card",
    areaServed: [
      { "@type": "Place", name: "Egypt" },
      { "@type": "Place", name: "White Desert National Park" },
      { "@type": "Place", name: "Bahariya Oasis" },
      { "@type": "Place", name: "Western Desert, Egypt" },
    ],
    sameAs: [
      "https://www.instagram.com/bedouintrailseg",
      "https://www.facebook.com/bedouintrails",
      "https://ar.tripadvisor.com/Attraction_Review-g294202-d34391404-Reviews-Bedouin_Trails-Giza_Giza_Governorate.html",
    ],
  };

  return (
    <main className={styles.home}>
      <h1 className="sr-only">{t("meta_title_home")}</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <div className="carousel">
        <HeroCarousel
          slides={heroSlides}
          ctaHref="/journeys"
          featuredTrip={
            featuredCards[0] ? { slug: featuredCards[0].slug, name: featuredCards[0].name, image: featuredCards[0].image } : null
          }
        />
      </div>

      <ScrollReveal as="div" className={styles.trustBar}>
        <div className={styles.trustItem}>
          <h3>+{trapCount}</h3>
          <p>{t("number_of_destinations")}</p>
        </div>
        <div className={styles.trustItem}>
          <h3>+1000</h3>
          <p>{t("our_clients")}</p>
        </div>
        <div className={styles.trustItem}>
          <h3>+15</h3>
          <p>{t("experience_years")}</p>
        </div>
      </ScrollReveal>

      <ScrollReveal as="div" className={styles.whyChooseSection}>
        <h2>{t("why_choose_us")}</h2>
        <div className={styles.whyChooseList}>
          {[1, 2, 3].map((n, i) => {
            const Icon = WHY_CHOOSE_ICONS[i];
            return (
              <div key={n} className={styles.whyChooseItem}>
                <div className={styles.icon}>
                  <Icon />
                </div>
                <div>
                  <h3>{t(`why_choose_us_${n}_title` as any)}</h3>
                  <p>{t(`why_choose_us_${n}_body` as any)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>

      <ScrollReveal className={`${styles.sectionHead} ${styles.sectionHeadTop} ${styles.sectionHeadCenter}`}>
        <h2>{t("featured_journeys")}</h2>
      </ScrollReveal>
      <div className={styles.adventuresSlider}>
        <TripCarousel data={tripCards} />
      </div>
      <div className={styles.adventuresCta}>
        <Link href="/journeys" className={styles.pillButton}>
          {t("all_tours")} <FaArrowRight size={13} />
        </Link>
      </div>

      <ScrollReveal as="div" className={styles.activitiesGrid}>
        {ACTIVITY_IMAGES.map((item) => (
          <Link key={item.key} href="/journeys" className={styles.activityTile}>
            <Image src={item.img} alt={t(item.key)} loading="lazy" width={300} height={200} />
            <h3>{t(item.key)}</h3>
          </Link>
        ))}
      </ScrollReveal>

      <ScrollReveal as="section" className={styles.testimonialSection}>
        <h2>{t("what_our_guests_say")}</h2>
        <ReviewCarousel
          data={[
            ...guestReviews,
            { id: -1, userName: t("review_1_name"), userImage: null, stars: 5, comment: t("review_1_comment") },
            { id: -2, userName: t("review_2_name"), userImage: null, stars: 5, comment: t("review_2_comment") },
            { id: -3, userName: t("review_3_name"), userImage: null, stars: 5, comment: t("review_3_comment") },
          ]}
        />
        <a
          className={styles.tripadvisorLink}
          href="https://ar.tripadvisor.com/Attraction_Review-g294202-d34391404-Reviews-Bedouin_Trails-Giza_Giza_Governorate.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTripadvisor size={20} /> {t("see_all_reviews_tripadvisor")}
        </a>
      </ScrollReveal>

      {spotlightTrap && (
        <div className={styles.spotlightSection}>
          <ScrollReveal className={styles.spotlightCard}>
            {spotlightImages[0] && (
              <div className={`${styles.spotlightPolaroid} ${styles.left}`}>
                <SafeImage src={spotlightImages[0]} alt={spotlightName ?? ""} width={170} height={150} />
              </div>
            )}
            <div className={`${styles.spotlightPolaroid} ${styles.right}`}>
              <SafeImage src="/img/white-desert-polaroid.jpg" alt="White Desert landscape" width={170} height={150} />
            </div>
            <span className={styles.spotlightEyebrow}>{t("featured_journeys")}</span>
            <h2 className={styles.spotlightTitle}>{spotlightName}</h2>
            <div className={styles.spotlightMeta}>
              <span>{spotlightTrap.duration} {t("days")}</span>
              <span>•</span>
              <span>{spotlightTrap.countPeople} {t("booking")}</span>
            </div>
            <Link href={`/journeys/${spotlightTrap.slug}`} className={styles.pillButton}>
              {t("explore_tour")}
            </Link>
          </ScrollReveal>
        </div>
      )}

      <ScrollReveal as="div" className={styles.expertSection}>
        <div className={styles.collageWrap}>
          <div className={styles.scene}>
            <div className={styles.collageWrapper}>
              <div className={styles.pillLarge}>
                <Image src="/img/night-camp.webp" alt="Bedouin camp tent under a starry desert sky" width={400} height={500} sizes="(max-width: 480px) 220px, 300px" />
                <div className={styles.grainOverlay} />
              </div>
              <div className={styles.pillSmall}>
                <Image src="/img/desert-drive.webp" alt="4x4 driving across the sand dunes of Egypt's Western Desert" width={300} height={400} sizes="(max-width: 480px) 150px, 210px" />
                <div className={styles.grainOverlay} />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.expertText}>
          <h2>{t("our_safari_story")}</h2>
          <p>{t("safari_experience_message")}</p>
          <Link href="/about" className={styles.textLink}>
            {t("about")} <FaArrowRight size={13} />
          </Link>
        </div>
      </ScrollReveal>

      <ScrollReveal as="div" className={styles.faqSection}>
        <h2>{t("faq_title")}</h2>
        <div className={styles["faq-accordion"]}>
          <FaqAccordion faqs={homeFaqs} />
        </div>
        <div className={styles.faqFooterLine}>
          <Link href="/contact" className={styles.pillButton}>
            {t("contact_us")}
          </Link>
        </div>
      </ScrollReveal>

      {homeBlogs.length > 0 && (
        <div className={styles.journalSection}>
          <ScrollReveal className={styles.sectionHead}>
            <h2>{t("blogs")}</h2>
            <Link href="/blogs" className={styles.sectionLink}>
              {t("read_more_articles")} <FaArrowRight size={13} />
            </Link>
          </ScrollReveal>
          <div className={styles.journalList}>
            {homeBlogs.map((blog, i) => (
              <ScrollReveal key={blog.id} as="div" className={styles.journalItem} delay={i * 100}>
                <SafeImage src={blog.image || `/img/adventure${i % 2 === 0 ? "" : "1"}.webp`} alt={blog.title} loading="lazy" width={400} height={300} style={{ objectFit: "cover", borderRadius: "20px" }} />
                <div>
                  <span className={styles.journalEyebrow}>{t("blogs")}</span>
                  <h3 className={styles.journalTitle}>{blog.title}</h3>
                  <p className={styles.journalExcerpt}>{blog.description}...</p>
                  <Link href={`/blogs/${blog.slug}`} className={styles.textLink}>
                    {t("read_story")} <FaArrowRight size={13} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      )}

      <ScrollReveal as="div" className={styles.socialSection}>
        <h2 className={styles.socialHandle}>@bedouintrailseg</h2>
        <div className={styles.socialGrid}>
          <a className={styles.socialTile} target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/bedouintrailseg">
            <Image src="/img/social-1.webp" alt="White Desert dunes at sunset" loading="lazy" width={300} height={400} style={{ objectFit: "cover", objectPosition: "40% center", borderRadius: "20px" }} />
          </a>
          <a className={styles.socialTile} target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/bedouintrailseg">
            <Image src="/img/social-2.webp" alt="Desert meditation in the White Desert" loading="lazy" width={300} height={400} style={{ objectFit: "cover", borderRadius: "20px" }} />
          </a>
          <a className={styles.socialTile} target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/bedouintrailseg">
            <Image src="/img/social-3.webp" alt="Travelers exploring the Black Desert at sunset" loading="lazy" width={300} height={400} style={{ objectFit: "cover", borderRadius: "20px" }} />
          </a>
        </div>
        <a
          className={styles.pillButton}
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.instagram.com/bedouintrailseg"
        >
          <FaInstagram /> {t("follow_us")}
        </a>
      </ScrollReveal>

    </main>
  );
}
