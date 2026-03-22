"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Send, CheckCircle } from "lucide-react";

export default function NewsletterForm() {
  const t = useTranslations("home.newsletter");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("supporter");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });

      if (res.ok) {
        setSuccess(true);
        setEmail("");
      }
    } catch {
      // Handle error silently
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center" style={{ gap: "0.75rem", padding: "2rem 0" }}>
        <CheckCircle size={36} style={{ color: "#C9A84C" }} />
        <p
          className="font-heading"
          style={{
            fontSize: "1.125rem",
            fontWeight: 500,
            color: "#C9A84C",
          }}
        >
          {t("success")}
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "40rem", margin: "0 auto" }}>
      <h3
        className="font-heading"
        style={{
          fontSize: "clamp(1.375rem, 3vw, 2rem)",
          fontWeight: 600,
          color: "#F5F0E8",
          marginBottom: "0.5rem",
        }}
      >
        {t("title")}
      </h3>
      <p
        style={{
          fontSize: "0.875rem",
          color: "#B0AAA2",
          fontWeight: 300,
          marginBottom: "1.5rem",
        }}
      >
        {t("subtitle")}
      </p>

      <form onSubmit={handleSubmit}>
        <div
          className="flex flex-col sm:flex-row"
          style={{ gap: "0.75rem", alignItems: "stretch" }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("email")}
            style={{
              flex: 1,
              padding: "0.875rem 1.25rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "100px",
              color: "#F5F0E8",
              fontSize: "0.9375rem",
              fontFamily: '"Outfit", sans-serif',
              minWidth: 0,
              transition: "border-color 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              padding: "0.875rem 1.25rem",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "100px",
              color: "#D0CBC3",
              fontSize: "0.8125rem",
              fontFamily: '"Outfit", sans-serif',
              cursor: "pointer",
              appearance: "none",
              WebkitAppearance: "none",
              paddingRight: "2.5rem",
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%239A958D' viewBox='0 0 24 24'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 1rem center",
            }}
          >
            <option value="supporter">{t("supporter")}</option>
            <option value="volunteer">{t("volunteer")}</option>
            <option value="donor">{t("donor")}</option>
            <option value="partner">{t("partner")}</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-gold"
            style={{
              whiteSpace: "nowrap",
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              opacity: loading ? 0.5 : 1,
            }}
          >
            <Send size={14} />
            {t("subscribe")}
          </button>
        </div>
        <p
          style={{
            fontSize: "0.6875rem",
            color: "#B0AAA2",
            marginTop: "1rem",
            fontWeight: 300,
          }}
        >
          {t("privacy")}
        </p>
      </form>
    </div>
  );
}
