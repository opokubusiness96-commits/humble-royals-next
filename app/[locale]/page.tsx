import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import ImpactCounter from "@/components/ImpactCounter";
import DonateSection from "@/components/DonateSection";
import NewsletterForm from "@/components/NewsletterForm";
import { ArrowRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: t("title"),
    description: t("subtitle"),
    keywords: [
      "Humble Royals",
      "gemeinnützig",
      "Frankfurt",
      "Ghana",
      "Verein",
      "Community",
      "Jugendförderung",
      "Ehrenamt",
      "Diaspora",
      "Handball",
      "youth empowerment",
    ],
    openGraph: {
      title: t("title"),
      description: t("subtitle"),
      images: [{ url: "/images/team-group.jpg", width: 1200, height: 630, alt: "Humble Royals Foundation team in Ghana" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("subtitle"),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <>
      {/* ── Hero — flex-end, content at bottom ── */}
      <section
        className="relative overflow-hidden flex items-end"
        style={{ minHeight: "100vh", background: "#080808" }}
      >
        {/* Background image with opacity */}
        <div
          className="absolute inset-0"
          style={{ opacity: 0.4, transform: "scale(1.05)" }}
        >
          <Image
            src="/images/team-group.jpg"
            alt="Humble Royals Foundation youth handball team training in Cantonments, Accra, Ghana"
            fill
            priority
            className="object-cover"
          />
        </div>
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)",
          }}
        />

        <div
          className="relative z-10 w-full"
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "8rem 2rem 6rem" }}
        >
          <FadeUp>
            <span className="label-badge" style={{ marginBottom: "1.5rem" }}>
              {t("badge")}
            </span>
          </FadeUp>

          <FadeUp delay={150}>
            <h1 style={{ marginBottom: "1.75rem", maxWidth: "14ch" }}>
              {t("title")}
            </h1>
          </FadeUp>

          <FadeUp delay={250}>
            <p
              className="font-heading"
              style={{
                fontSize: "clamp(1.125rem, 2vw, 1.375rem)",
                color: "#C9A84C",
                maxWidth: "32rem",
                marginBottom: "1.25rem",
                lineHeight: 1.6,
                fontWeight: 400,
                fontStyle: "italic",
              }}
            >
              {t("slogan")}
            </p>
          </FadeUp>

          <FadeUp delay={350}>
            <p
              style={{
                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                color: "#D0CBC3",
                maxWidth: "32rem",
                marginBottom: "2.5rem",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              {t("subtitle")}
            </p>
          </FadeUp>

          <FadeUp delay={450}>
            <div className="flex flex-wrap" style={{ gap: "1rem" }}>
              <Link href="/get-involved" className="btn btn-gold">
                {t("donateNow")}
                <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="btn btn-outline">
                {t("learnMore")}
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Impact Bar ── */}
      <section
        className="section-dark-glow"
        style={{
          background: "#141414",
          borderTop: "1px solid rgba(201, 168, 76, 0.08)",
          borderBottom: "1px solid rgba(201, 168, 76, 0.08)",
          padding: "4rem 0",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: "2rem", textAlign: "center" }}>
              <ImpactCounter
                number={t("impactNumbers.youth")}
                suffix="+"
                label={t("impact.youth")}
              />
              <ImpactCounter
                number={t("impactNumbers.sessions")}
                suffix="+"
                label={t("impact.sessions")}
              />
              <ImpactCounter
                number={t("impactNumbers.careers")}
                suffix="+"
                label={t("impact.careers")}
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Project Preview ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div
              className="card-hover grid grid-cols-1 md:grid-cols-2 items-center"
              style={{
                background: "#141414",
                border: "1px solid rgba(255,255,255,0.04)",
                borderRadius: "1rem",
                overflow: "hidden",
                gap: 0,
              }}
            >
              <div className="relative" style={{ aspectRatio: "16/10", overflow: "hidden" }}>
                <Image
                  src="/images/court-action.jpg"
                  alt="Youth handball training session at Cantonments court in Accra, Ghana"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span
                    style={{
                      background: "#C9A84C",
                      color: "#080808",
                      fontSize: "0.625rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      padding: "0.375rem 1rem",
                      borderRadius: "100px",
                      fontFamily: '"Outfit", sans-serif',
                    }}
                  >
                    {t("projectPreview.badge")}
                  </span>
                </div>
              </div>
              <div style={{ padding: "2rem" }}>
                <h3 style={{ marginBottom: "0.75rem" }}>
                  {t("projectPreview.title")}
                </h3>
                <p
                  style={{
                    fontSize: "0.9375rem",
                    marginBottom: "1.25rem",
                    fontWeight: 300,
                  }}
                >
                  {t("projectPreview.description")}
                </p>
                <Link
                  href="/projects"
                  className="flex items-center"
                  style={{
                    gap: "0.5rem",
                    fontSize: "0.75rem",
                    color: "#C9A84C",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  {t("flagship.cta")}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Flagship ── */}
      <section
        className="section-dark-glow"
        style={{ padding: "7rem 0", background: "#141414" }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("flagship.label")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "1.5rem" }}>
              {t("flagship.title")}
            </h2>
          </FadeUp>
          <FadeUp delay={100}>
            <p
              style={{
                fontSize: "0.9375rem",
                maxWidth: "48rem",
                lineHeight: 1.8,
                fontWeight: 300,
                marginBottom: "2rem",
              }}
            >
              {t("flagship.description")}
            </p>
          </FadeUp>
          <FadeUp delay={200}>
            <Link href="/projects" className="btn btn-gold">
              {t("flagship.cta")}
              <ArrowRight size={16} />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── Mission ── */}
      <section style={{ padding: "7rem 0" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 2rem",
            textAlign: "center",
          }}
        >
          <FadeUp>
            <SectionLabel text={t("mission.label")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "1.5rem" }}>
              {t("mission.title")}
            </h2>
          </FadeUp>
          <FadeUp delay={100}>
            <p
              style={{
                fontSize: "0.9375rem",
                maxWidth: "32rem",
                margin: "0 auto 2.5rem",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              {t("mission.description")}
            </p>
          </FadeUp>
          <FadeUp delay={200}>
            <Link href="/about" className="btn btn-outline">
              {t("mission.cta")}
              <ArrowRight size={16} />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── CTA Banner with Gold Gradient ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div
              className="cta-banner-bg relative overflow-hidden"
              style={{
                borderRadius: "1.5rem",
                padding: "5rem 3rem",
                textAlign: "center",
              }}
            >
              <h2 style={{ color: "#080808", position: "relative", zIndex: 1 }}>
                {t("mission.title")}
              </h2>
              <p
                style={{
                  color: "rgba(8, 8, 8, 0.65)",
                  position: "relative",
                  zIndex: 1,
                  maxWidth: "28rem",
                  margin: "1.25rem auto 2.5rem",
                  fontSize: "1rem",
                  fontWeight: 400,
                }}
              >
                {t("mission.description")}
              </p>
              <a
                href="https://gofund.me/63e6ef21"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white"
                style={{ position: "relative", zIndex: 1 }}
              >
                {t("donateNow")}
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Donate Section ── */}
      <section
        className="section-dark-glow"
        style={{ padding: "7rem 0", background: "#141414" }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 2rem",
            textAlign: "center",
          }}
        >
          <FadeUp>
            <SectionLabel text={t("mission.label")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "2rem" }}>
              {t("mission.title")}
            </h2>
            <div className="flex justify-center">
              <DonateSection />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section
        style={{
          background: "#141414",
          borderTop: "1px solid rgba(201, 168, 76, 0.06)",
          padding: "5rem 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 2rem",
            textAlign: "center",
          }}
        >
          <FadeUp>
            <NewsletterForm />
          </FadeUp>
        </div>
      </section>
    </>
  );
}
