"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { FaArrowRight } from "react-icons/fa";
import styles from "./contact.module.scss";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const t = useTranslations();
  const locale = useLocale();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale, website }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
      if (typeof window !== "undefined") {
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({ event: "form_submit", form_name: "contact" });
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.formSuccess}>
        <p>{t("contact_form_success")}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="contact-name" className={styles.fieldLabel}>{t("full_name")}</label>
          <input
            id="contact-name"
            type="text"
            placeholder={t("full_name")}
            required
            minLength={2}
            maxLength={100}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="contact-email" className={styles.fieldLabel}>{t("email_address")}</label>
          <input
            id="contact-email"
            type="email"
            placeholder={t("email_address")}
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
      </div>
      <div className={styles.fieldGroup}>
        <label htmlFor="contact-phone" className={styles.fieldLabel}>
          {t("whatsapp_number")} <span className={styles.fieldOptional}>{t("optional")}</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          placeholder={t("whatsapp_number")}
          minLength={6}
          maxLength={20}
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
        />
      </div>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
      <div className={styles.fieldGroup}>
        <label htmlFor="contact-message" className={styles.fieldLabel}>{t("your_message")}</label>
        <textarea
          id="contact-message"
          placeholder={t("your_message")}
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        />
      </div>
      <button type="submit" className={styles.pillButton} disabled={status === "loading"}>
        {status === "loading" ? t("sending") : t("send_message")} <FaArrowRight size={13} />
      </button>
      {status === "error" && <p className={styles.formError}>{t("contact_form_error")}</p>}
    </form>
  );
}
