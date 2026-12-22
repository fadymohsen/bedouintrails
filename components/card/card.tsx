import { Link } from "@/lib/i18n/navigation";
import { FaStar } from "react-icons/fa";
import { useTranslations } from "next-intl";
import SafeImage from "@/components/safe-image/safe-image";
import type { TripCardData } from "@/lib/mappers/trap";
import styles from "./card.module.scss";

type CardProps = {
  data: TripCardData;
  href?: string;
  featured?: boolean;
};

export default function Card({ data, href, featured }: CardProps) {
  const t = useTranslations();
  if (!data) return null;

  const targetHref = href ?? `/journeys/${data.slug}`;

  return (
    <Link href={targetHref} className={`${styles.safariCard} safari-card`}>
      <div className={styles.imageContainer}>
        {featured && (
          <div className={styles.featuredBadge}>{t("featured")}</div>
        )}
        {data.rate > 0 && (
          <div className={styles.ratingBadge}>
            <span>
              <FaStar size={20} /> {data.rate}
            </span>
          </div>
        )}

        <SafeImage
          src={data.image || "/img/adventure1.webp"}
          alt={data.name}
          loading="lazy"
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className={styles.titleBadge}>
        <h3>{data.name}</h3>
      </div>

      <div className={styles.infoSection}>
        {data.category && (
          <span className={styles.categoryChip}>
            {t(`category_${data.category.replace(/-/g, "_")}`)}
          </span>
        )}
        {data.description && (
          <p className={styles.description}>{data.description}</p>
        )}
        <div className={styles.locationRow}>
          <div className={styles.locItem}>
            <span className={styles.date}>{t("destination_point")}</span>
            <span className={styles.name}>{data.interfaceTo}</span>
          </div>

          <div className={styles.locItem}>
            <span className={styles.date}>{t("starting_point")}</span>
            <span className={styles.name}>{data.interfaceFrom}</span>
          </div>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statPill}>
            {data.duration} {t("days")}
          </div>
        </div>

        <span className={styles.detailsBtn}>{t("view_details")}</span>
      </div>
    </Link>
  );
}
