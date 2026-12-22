import Image from "next/image";
import { Link } from "@/lib/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { localize } from "@/lib/i18n/localized";
import { getLocalFallbackImage } from "@/lib/image-fallback";
import type { Locale } from "@/lib/i18n/config";
import styles from "./related-trips.module.scss";

interface RelatedTripsProps {
  locale: Locale;
  heading: string;
  ctaLabel: string;
  /** When provided, show only these specific trips (by ID) in order */
  tripIds?: number[];
  /** When provided, show only these specific trips (by slug) in order */
  slugs?: string[];
}

export default async function RelatedTrips({ locale, heading, ctaLabel, tripIds, slugs }: RelatedTripsProps) {
  const traps = slugs
    ? await prisma.trap.findMany({
        where: { slug: { in: slugs }, status: "active" },
        include: { galleries: { take: 1, orderBy: { id: "asc" } } },
      })
    : tripIds
    ? await prisma.trap.findMany({
        where: { id: { in: tripIds }, status: "active" },
        include: { galleries: { take: 1, orderBy: { id: "asc" } } },
      })
    : await prisma.trap.findMany({
        where: { status: "active" },
        take: 3,
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        include: { galleries: { take: 1, orderBy: { id: "asc" } } },
      });

  // Preserve specified order (slugs or ids), capped to 3
  const ordered = slugs
    ? (slugs.slice(0, 3).map((s) => traps.find((t) => t.slug === s)).filter(Boolean) as typeof traps)
    : tripIds
    ? (tripIds.slice(0, 3).map((id) => traps.find((t) => t.id === id)).filter(Boolean) as typeof traps)
    : traps;

  if (ordered.length === 0) return null;

  return (
    <div className={styles["related-trips"]}>
      <h2>{heading}</h2>
      <div className={styles["related-grid"]}>
        {ordered.map((trap) => {
          const name = localize(trap.nameEn, trap.nameAr, locale, trap.nameI18n as Record<string, string> | null);
          const image = trap.galleries[0]?.image ? getLocalFallbackImage(trap.galleries[0].image) : "/img/adventure.webp";
          return (
            <Link key={trap.id} href={`/journeys/${trap.slug}`} className={styles["trip-card"]}>
              <div className={styles["trip-image"]}>
                <Image src={image} alt={name} fill style={{ objectFit: "cover" }} />
              </div>
              <div className={styles["trip-info"]}>
                <h3>{name}</h3>
                <span className={styles["trip-duration"]}>{trap.duration} days</span>
                <span className={styles["trip-cta"]}>{ctaLabel} →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
