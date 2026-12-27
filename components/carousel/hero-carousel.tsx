"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/lib/i18n/navigation";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useTranslations } from "next-intl";
import styles from "./carousel.module.scss";

export type HeroSlide = {
  image: string;
  title: string;
  description: string;
  objectPosition?: string;
};

export type HeroFeaturedTrip = {
  slug: string;
  name: string;
  image: string | null;
};

type HeroCarouselProps = {
  slides: HeroSlide[];
  ctaHref?: string;
  featuredTrip?: HeroFeaturedTrip | null;
};

export default function HeroCarousel({ slides, ctaHref = "/journeys", featuredTrip }: HeroCarouselProps) {
  const t = useTranslations();
  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  function goTo(index: number) {
    setActiveIndex((index + slides.length) % slides.length);
  }

  return (
    <div
      className={styles.heroContainer}
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onFocus={() => { pausedRef.current = true; }}
      onBlur={() => { pausedRef.current = false; }}
    >
      <div className={styles.mainBg}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`${styles.bgLayer} ${index === activeIndex ? styles.active : ""}`}
          >
            <Image
              src={slide.image}
              alt={slide.title || "Desert safari adventure"}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1328px) 100vw, 1328px"
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              quality={80}
              style={{ objectFit: "cover", objectPosition: slide.objectPosition ?? "center" }}
            />
          </div>
        ))}
      </div>

      <div className={styles.mainContent}>
        <div className={styles.contentStack}>
          {slides.map((slide, index) => (
            <div key={index} className={`${styles.contentItem} ${index === activeIndex ? styles.active : styles.exit}`}>
              <p className={styles.slideTitle}>{slide.title}</p>
              <p>{slide.description}</p>
            </div>
          ))}
        </div>
        <Link href={ctaHref} className={styles.heroCta}>
          {t("begin_your_journey")}
        </Link>
      </div>

      {featuredTrip && (
        <Link href={`/journeys/${featuredTrip.slug}`} className={styles.nextDeparture}>
          <Image src={featuredTrip.image || "/img/adventure.webp"} alt={featuredTrip.name} width={64} height={64} style={{ objectFit: "cover", borderRadius: 8 }} />
          <div className={styles.nextDepartureText}>
            <span className={styles.eyebrow}>{t("featured_journeys")}</span>
            <strong>{featuredTrip.name}</strong>
            <span className={styles.nextDepartureLink}>
              {t("view_details")} <FaArrowRight size={11} />
            </span>
          </div>
        </Link>
      )}

      {slides.length > 1 && (
        <>
          <button
            className={`${styles.heroArrow} ${styles.heroArrowPrev}`}
            onClick={() => goTo(activeIndex - 1)}
            aria-label={t("prev_slide")}
          >
            <FaChevronLeft size={18} />
          </button>
          <button
            className={`${styles.heroArrow} ${styles.heroArrowNext}`}
            onClick={() => goTo(activeIndex + 1)}
            aria-label={t("next_slide")}
          >
            <FaChevronRight size={18} />
          </button>
          <div className={styles.heroDots}>
            {slides.map((slide, index) => (
              <button
                key={index}
                className={`${styles.heroDot} ${index === activeIndex ? styles.active : ""}`}
                onClick={() => goTo(index)}
                aria-label={slide.title || `Slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
