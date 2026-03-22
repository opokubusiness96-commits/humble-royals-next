"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { setConsent } from "@/lib/tracking";

const texts = {
  de: {
    message:
      "Wir nutzen Cookies um unsere Website zu verbessern und den Erfolg unserer Kampagnen zu messen.",
    learnMore: "Mehr erfahren",
    decline: "Nur notwendige",
    accept: "Alle akzeptieren",
    privacyHref: "/datenschutz" as const,
  },
  en: {
    message:
      "We use cookies to improve our website and measure the success of our campaigns.",
    learnMore: "Learn more",
    decline: "Necessary only",
    accept: "Accept all",
    privacyHref: "/datenschutz" as const,
  },
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const locale = useLocale();
  const t = texts[locale as keyof typeof texts] ?? texts.de;

  useEffect(() => {
    const stored = localStorage.getItem("hr_cookie_consent");
    if (!stored) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    setConsent(true);
    setVisible(false);
  }

  function handleDecline() {
    setConsent(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: "rgba(20, 20, 20, 0.97)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(201, 168, 76, 0.1)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0.875rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        <p
          style={{
            fontSize: "0.8125rem",
            color: "#B0AAA2",
            fontWeight: 300,
            lineHeight: 1.6,
            flex: "1 1 auto",
            margin: 0,
          }}
        >
          {t.message}{" "}
          <Link
            href={t.privacyHref}
            style={{
              color: "#C9A84C",
              textDecoration: "underline",
              textUnderlineOffset: "2px",
            }}
          >
            {t.learnMore}
          </Link>
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.25rem",
            flexShrink: 0,
          }}
        >
          <button
            onClick={handleDecline}
            style={{
              background: "none",
              border: "none",
              color: "#8B7A4A",
              fontSize: "0.75rem",
              fontWeight: 400,
              cursor: "pointer",
              padding: 0,
              fontFamily: "Outfit, sans-serif",
              letterSpacing: "0.02em",
              transition: "color 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#B0AAA2")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#8B7A4A")
            }
          >
            {t.decline}
          </button>
          <button
            onClick={handleAccept}
            className="btn btn-gold"
            style={{
              padding: "0.625rem 1.75rem",
              fontSize: "0.75rem",
            }}
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
