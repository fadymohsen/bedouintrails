"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./whatsapp-float.module.scss";

const PHONE = "201002717380";

/** Maps URL path segments to reference codes that appear in the WhatsApp message. */
const REF_MAP: Record<string, string> = {
  "white-desert-safari":    "EN-WDSAFARI",
  "white-desert-egypt":     "EN-WDESERT",
  "white-desert-camping":   "EN-CAMPING",
  "white-desert-hiking":    "EN-WDHIKE",
  "white-desert-tour-from-cairo": "EN-WDTOUR",
  "white-desert-tour-cost": "EN-WDCOST",
  "white-desert-vs-wadi-rum": "EN-COMPARE",
  "egypt-safari-tours":     "EN-SAFARI",
  "egypt-desert-tour":      "EN-DESERT",
  "bahariya-oasis":         "EN-BAHARIYA",
  "black-desert-egypt":     "EN-BLACK",
  "crystal-mountain-egypt": "EN-CRYSTAL",
  "jara-cave":              "EN-JARA",
  "siwa-oasis-tour":        "EN-SIWA",
  "camel-trek":             "EN-CAMEL",
  "desert-trekking-egypt":  "EN-DTREK",
  "multi-day-desert-trek":  "EN-MULTITREK",
  "desert-yoga-retreat":    "EN-YOGA",
  "sahara-hiking-egypt":    "EN-HIKING",
  "how-to-get-to-white-desert": "EN-HOWTO",
  "best-time-to-visit-white-desert": "EN-BESTTIME",
  "what-to-pack-white-desert": "EN-PACKING",
  "desert-safety-guide":    "EN-SAFETY",
  "stargazing-western-desert": "EN-STARS",
  "western-desert-egypt-guide": "EN-WESTERN",
  "private-desert-safari-egypt": "EN-PRIVATE",
  "journeys":               "EN-TOURS",
  "about":                  "EN-ABOUT",
  "contact":                "EN-CONTACT",
  "faq":                    "EN-FAQ",
};

function getRefCode(pathname: string): string {
  // Strip locale prefix: /en/camel-trek → camel-trek
  const segment = pathname.replace(/^\/[a-z]{2}(\/|$)/, "").replace(/^\//, "").split("/")[0];
  return REF_MAP[segment] ?? "EN-GENERAL";
}

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const t = useTranslations();
  const ref = getRefCode(pathname);
  const message = encodeURIComponent(`${t("whatsapp_inquiry")} Ref: ${ref}`);
  const href = `https://wa.me/${PHONE}?text=${message}`;

  function handleClick() {
    if (typeof window !== "undefined") {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({ event: "whatsapp_click", page_path: pathname, ref_code: ref });
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappFloat}
      aria-label="Chat on WhatsApp"
      onClick={handleClick}
    >
      <FaWhatsapp />
    </a>
  );
}
