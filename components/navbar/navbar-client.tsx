"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link } from "@/lib/i18n/navigation";
import { usePathname } from "@/lib/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { FaBars } from "react-icons/fa";
import LanguageSwitcher from "@/components/language-switcher/language-switcher";
import { isRtl, type Locale } from "@/lib/i18n/config";
import styles from "./navbar.module.scss";

type NavbarUser = { firstName: string; image: string | null } | null;

export default function NavbarClient({ user }: { user: NavbarUser }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: t("home") },
    { path: "/about", label: t("about") },
    { path: "/journeys", label: t("journeys") },
    { path: "/articles", label: t("articles") },
    { path: "/faq", label: t("faq") },
    { path: "/contact", label: t("contact") },
  ];

  const guideLinks = [
    { path: "/white-desert-tour-from-cairo", label: t("guide_whitetour_breadcrumb") },
    { path: "/egypt-safari-tours", label: t("guide_safaritours_breadcrumb") },
    { path: "/bahariya-oasis", label: t("guide_bahariya_breadcrumb") },
    { path: "/black-desert-egypt", label: t("guide_black_breadcrumb") },
    { path: "/camel-trek", label: t("guide_camel_breadcrumb") },
    { path: "/desert-yoga-retreat", label: t("guide_yoga_breadcrumb") },
    { path: "/multi-day-desert-trek", label: t("guide_trek_breadcrumb") },
    { path: "/white-desert-camping", label: t("guide_camping_breadcrumb") },
    { path: "/white-desert-safari", label: t("guide_wdsafari_breadcrumb") },
    { path: "/white-desert-hiking", label: t("guide_wdhike_breadcrumb") },
    { path: "/siwa-oasis-tour", label: t("guide_siwa_breadcrumb") },
  ];

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/");
  const navDirection = isRtl(locale) ? "rtl" : "ltr";

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.logo}>
        <Link href="/">
          <Image src="/img/logo.png" alt="Bedouin Trails" width={50} height={50} />
        </Link>
      </div>

      <div className={`${styles.navLinks} ${styles.navLinksDesktop}`} style={{ direction: navDirection }}>
        {navLinks.map((link) => (
          <div key={link.path} className={`${styles.navLink} ${isActive(link.path) ? styles.active : ""}`}>
            <Link href={link.path}>{link.label}</Link>
          </div>
        ))}
        <div className={`${styles.navLink} ${styles.navLinkGuides} ${guideLinks.some((l) => isActive(l.path)) ? styles.active : ""}`}>
          <span className={styles.guidesToggle}>
            {t("travel_guides")} <span className={styles.guidesChevron}>▾</span>
          </span>
          <div className={styles.guidesDropdown}>
            {guideLinks.map((link) => (
              <Link key={link.path} href={link.path} className={`${styles.guidesDropdownItem} ${isActive(link.path) ? styles.active : ""}`}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.navDropdown} ref={dropdownRef}>
        <button
          className={`${styles.navDropdown__trigger} ${dropdownOpen ? styles.open : ""}`}
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <FaBars size={14} />
        </button>
        {dropdownOpen && (
          <div className={styles.navDropdown__menu} style={{ direction: navDirection }}>
            <div className={styles.navDropdown__menuHeader}>
              <div className={styles.navDropdown__menuLogo}>
                <Image src="/img/logo.png" alt="Bedouin Trails" width={40} height={40} />
              </div>
              <div className={styles.navDropdown__menuHeaderActions}>
                <LanguageSwitcher />
                <button
                  className={styles.navDropdown__closeBtn}
                  onClick={() => setDropdownOpen(false)}
                  aria-label="Close navigation"
                >
                  <span style={{ fontSize: "32px", color: "white", lineHeight: 1 }}>&times;</span>
                </button>
              </div>
            </div>

            <div className={styles.navDropdown__links}>
              {navLinks.map((link) => (
                <div
                  key={link.path}
                  className={`${styles.navDropdown__item} ${isActive(link.path) ? styles.active : ""}`}
                >
                  <Link href={link.path} onClick={() => setDropdownOpen(false)}>
                    {link.label}
                  </Link>
                </div>
              ))}
              <div className={styles.navDropdown__divider} />
              <div className={styles.navDropdown__sectionTitle}>{t("travel_guides")}</div>
              {guideLinks.map((link) => (
                <div
                  key={link.path}
                  className={`${styles.navDropdown__item} ${isActive(link.path) ? styles.active : ""}`}
                >
                  <Link href={link.path} onClick={() => setDropdownOpen(false)}>
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={styles.profile}>
        <LanguageSwitcher />
        <Link href="/journeys" className={styles.ctaBtn}>
          {t("explore_tours")}
        </Link>
      </div>
    </header>
  );
}
