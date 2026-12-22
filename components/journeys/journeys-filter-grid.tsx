"use client";

import { useMemo, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { useTranslations, useLocale } from "next-intl";
import Card from "@/components/card/card";
import PageHero from "@/components/page-hero/page-hero";
import type { TripCardData } from "@/lib/mappers/trap";
import { isRtl, type Locale } from "@/lib/i18n/config";
import styles from "./journeys.module.scss";

const CATEGORY_ORDER = [
  "black-white-desert-camping",
  "egypt-oasis-tours",
  "desert-hiking-trekking",
  "desert-camel-trekking",
  "desert-jeep-safari",
  "egypt-oases-discovery",
];

const FLAGSHIP_SLUGS = [
  "5-days-hiking-program",
  "8-days-hiking-program",
  "5-day-white-desert-camel-trekking-camping-expedition",
  "8-days-camel-program",
  "8-days-egypt-adventure-journey",
  "13-days-grand-egypt-desert-oases-journey",
];

export default function JourneysFilterGrid({
  trips,
  durations,
  categories,
}: {
  trips: TripCardData[];
  durations: number[];
  categories: string[];
}) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const hasActiveFilters = searchQuery !== "" || selectedDuration !== "" || selectedCategory !== "";

  const filtered = useMemo(() => {
    return trips.filter((trip) => {
      const matchesSearch =
        searchQuery === "" || trip.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDuration = selectedDuration === "" || trip.duration === Number(selectedDuration);
      const matchesCategory = selectedCategory === "" || trip.category === selectedCategory;
      return matchesSearch && matchesDuration && matchesCategory;
    });
  }, [trips, searchQuery, selectedDuration, selectedCategory]);

  const grouped = useMemo(() => {
    // When no filter active, exclude flagships from regular grid (they appear in the hero section)
    const baseTrips = hasActiveFilters
      ? filtered
      : filtered.filter((trip) => !FLAGSHIP_SLUGS.includes(trip.slug));

    if (selectedCategory) return [{ category: selectedCategory, trips: baseTrips }];

    const groups: { category: string; trips: TripCardData[] }[] = [];
    const sorted = [...CATEGORY_ORDER].filter((c) => categories.includes(c));

    for (const cat of sorted) {
      const catTrips = baseTrips.filter((trip) => trip.category === cat);
      if (catTrips.length > 0) groups.push({ category: cat, trips: catTrips });
    }

    const uncategorized = baseTrips.filter(
      (trip) => !trip.category || !sorted.includes(trip.category)
    );
    if (uncategorized.length > 0) groups.push({ category: "other", trips: uncategorized });

    return groups;
  }, [filtered, categories, selectedCategory, hasActiveFilters]);

  // Flagship cards shown in hero section above the filter bar (only when no active filter)
  const flagshipTrips = !hasActiveFilters
    ? FLAGSHIP_SLUGS.map((slug) => trips.find((t) => t.slug === slug)).filter(Boolean) as typeof trips
    : [];

  function clearFilters() {
    setSearchQuery("");
    setSelectedDuration("");
    setSelectedCategory("");
  }

  return (
    <>
      <PageHero title={t("journeys_title")} subtitle={t("journeys_hero_subtitle")} image="/journeys hero section.jpeg" eyebrow={t("journeys")} backgroundPosition="center" />

      {flagshipTrips.length > 0 && (
        <section className={styles.flagshipSection}>
          <div className={styles.flagshipHeader}>
            <h2 className={styles.flagshipTitle}>{t("flagship_programs")}</h2>
            <p className={styles.flagshipSubtitle}>{t("flagship_subtitle")}</p>
          </div>
          <div className={styles.flagshipGrid}>
            {flagshipTrips.map((trip) => (
              <Card key={trip.id} data={trip} featured />
            ))}
          </div>
        </section>
      )}

      <div className={styles.filterBar}>
        <div className={`${styles.filter} ${styles.selectFilter}`}>
          <div className={styles.selectWrapper}>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              <option value="">{t("all_categories")}</option>
              {CATEGORY_ORDER.filter((c) => categories.includes(c)).map((cat) => (
                <option key={cat} value={cat}>
                  {t(`category_${cat.replace(/-/g, "_")}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={`${styles.filter} ${styles.selectFilter}`}>
          <div className={styles.selectWrapper}>
            <select value={selectedDuration} onChange={(e) => setSelectedDuration(e.target.value)}>
              <option value="">{t("trip_duration")}</option>
              {durations.map((duration) => (
                <option key={duration} value={duration}>
                  {duration} {t("days")}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={`${styles.filter} ${styles.searchBar}`}>
          <IoSearchOutline className={styles.icon} />
          <input
            type="text"
            placeholder={t("search_by_trip_name")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {hasActiveFilters && (
          <button className={styles.clearFiltersBtn} onClick={clearFilters}>
            {t("clear_filters")}
          </button>
        )}
      </div>

      <div dir={isRtl(locale) ? "rtl" : "ltr"}>
        {grouped.length > 0 ? (
          grouped.map((group) => (
            <section key={group.category} className={styles.categorySection}>
              <h2 className={styles.categoryTitle}>
                {group.category === "other"
                  ? t("other_trips")
                  : t(`category_${group.category.replace(/-/g, "_")}`)}
              </h2>
              <div className={styles.cardsContainer}>
                {group.trips.map((trip) => (
                  <Card key={trip.id} data={trip} />
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className={styles.categorySection}>
            <div className={styles.noResults}>
              <p className={styles.noResultsText}>{t("no_results_found")}</p>
              <button className={styles.clearFiltersBtn} onClick={clearFilters}>
                {t("clear_filters")}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
