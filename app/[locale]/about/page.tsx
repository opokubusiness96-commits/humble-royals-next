import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import {
  ArrowRight,
  Building2,
  Globe,
  Trophy,
  BookOpen,
  Briefcase,
  Heart,
  Search,
  Users,
  Rocket,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return {
    title: t("title"),
    description: t("subtitle"),
    keywords: ["Humble Royals", "about", "gemeinnützig", "e.V.", "Ghana", "Frankfurt", "youth empowerment", "nonprofit"],
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  const pillars = [
    { key: "youthEmpowerment" as const, icon: <Trophy size={20} className="text-gold" /> },
    { key: "educationAccess" as const, icon: <BookOpen size={20} className="text-gold" /> },
    { key: "careerPathways" as const, icon: <Briefcase size={20} className="text-gold" /> },
    { key: "communityCare" as const, icon: <Heart size={20} className="text-gold" /> },
  ];

  const steps = [
    { key: "identify" as const, icon: <Search size={20} className="text-gold" />, step: "01" },
    { key: "train" as const, icon: <Users size={20} className="text-gold" />, step: "02" },
    { key: "prepare" as const, icon: <Rocket size={20} className="text-gold" />, step: "03" },
  ];

  return (
    <>
      {/* ── Hero (sub-page: 50vh, center) ── */}
      <section
        className="relative overflow-hidden flex items-center"
        style={{ minHeight: "50vh", background: "#080808" }}
      >
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/community-engagement.jpg" alt="Humble Royals community engagement and youth development programs" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp>
            <span className="label-badge">{t("badge")}</span>
          </FadeUp>
          <FadeUp delay={150}>
            <h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1>
          </FadeUp>
          <FadeUp delay={300}>
            <p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>
              {t("subtitle")}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("whoWeAre")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "1rem" }}>{t("orgName")}</h2>
          </FadeUp>
          <FadeUp delay={100}>
            <div style={{ maxWidth: "48rem", marginBottom: "2.5rem" }}>
              {t("orgDescription").split("\n\n").map((paragraph, i) => (
                <p key={i} style={{ fontSize: "0.9375rem", lineHeight: 1.8, fontWeight: 300, marginBottom: "1.25rem" }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={150}>
            <blockquote
              className="font-heading"
              style={{
                fontSize: "1.375rem",
                color: "#C9A84C",
                fontStyle: "italic",
                fontWeight: 400,
                maxWidth: "48rem",
                marginBottom: "2.5rem",
                paddingLeft: "1.5rem",
                borderLeft: "3px solid rgba(201, 168, 76, 0.3)",
                lineHeight: 1.6,
              }}
            >
              {t("slogan")}
            </blockquote>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "2rem", maxWidth: "42rem" }}>
            <FadeUp delay={200}>
              <div className="feature-card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2.25rem 1.75rem", textAlign: "center" }}>
                <div style={{ width: "3.25rem", height: "3.25rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <Building2 size={20} style={{ color: "#C9A84C" }} />
                </div>
                <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t("registeredNgo")}</h4>
                <p style={{ fontSize: "0.8125rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.7 }}>{t("registeredNgoDesc")}</p>
              </div>
            </FadeUp>
            <FadeUp delay={300}>
              <div className="feature-card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2.25rem 1.75rem", textAlign: "center" }}>
                <div style={{ width: "3.25rem", height: "3.25rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <Globe size={20} style={{ color: "#C9A84C" }} />
                </div>
                <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t("activeGhana")}</h4>
                <p style={{ fontSize: "0.8125rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.7 }}>{t("activeGhanaDesc")}</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Mission Pillars ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("missionLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("missionTitle")}</h2>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "2rem" }}>
            {pillars.map((pillar, i) => (
              <FadeUp key={pillar.key} delay={i * 100}>
                <div className="feature-card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2.25rem 1.75rem", textAlign: "center", height: "100%" }}>
                  <div style={{ width: "3.25rem", height: "3.25rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                    {pillar.icon}
                  </div>
                  <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t(`pillars.${pillar.key}`)}</h4>
                  <p style={{ fontSize: "0.8125rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.7 }}>{t(`pillars.${pillar.key}Desc`)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Founders ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("foundersLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("foundersTitle")}</h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2rem" }}>
            {/* Jerome */}
            <FadeUp delay={100}>
              <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1.5rem", overflow: "hidden", transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)" }}>
                <div className="relative" style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                  <Image src="/images/founders-court.jpg" alt={`${t("jerome.name")} - Co-founder of Humble Royals Foundation`} fill className="object-cover" style={{ filter: "brightness(0.9) contrast(1.05)" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 30%, rgba(8,8,8,0.92) 100%)" }} />
                  <div className="absolute" style={{ bottom: "1.5rem", left: "1.75rem", right: "1.75rem" }}>
                    <h3 style={{ fontSize: "1.75rem", fontWeight: 500 }}>{t("jerome.name")}</h3>
                    <p style={{ color: "#C9A84C", fontSize: "0.8125rem", fontWeight: 500, fontFamily: '"Outfit", sans-serif', textTransform: "uppercase", letterSpacing: "0.08em" }}>{t("jerome.role")}</p>
                  </div>
                </div>
                <div style={{ padding: "2rem" }}>
                  <p style={{ fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.8 }}>{t("jerome.bio")}</p>
                </div>
              </div>
            </FadeUp>

            {/* David */}
            <FadeUp delay={200}>
              <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1.5rem", overflow: "hidden", transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)" }}>
                <div className="relative" style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                  <Image src="/images/hhh.jpeg" alt={`${t("david.name")} - Co-founder of Humble Royals Foundation`} fill className="object-cover" style={{ filter: "brightness(0.9) contrast(1.05)" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 30%, rgba(8,8,8,0.92) 100%)" }} />
                  <div className="absolute" style={{ bottom: "1.5rem", left: "1.75rem", right: "1.75rem" }}>
                    <h3 style={{ fontSize: "1.75rem", fontWeight: 500 }}>{t("david.name")}</h3>
                    <p style={{ color: "#C9A84C", fontSize: "0.8125rem", fontWeight: 500, fontFamily: '"Outfit", sans-serif', textTransform: "uppercase", letterSpacing: "0.08em" }}>{t("david.role")}</p>
                  </div>
                </div>
                <div style={{ padding: "2rem" }}>
                  <p style={{ fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.8 }}>{t("david.bio")}</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── How We Work ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("howLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("howTitle")}</h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem" }}>
            {steps.map((s, i) => (
              <FadeUp key={s.key} delay={i * 100}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ width: "3.5rem", height: "3.5rem", background: "transparent", border: "1.5px solid rgba(201,168,76,0.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem", fontFamily: '"Cormorant Garamond", serif', fontSize: "1.5rem", fontWeight: 400, color: "#C9A84C", fontStyle: "italic" }}>
                    {s.step}
                  </div>
                  <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t(`steps.${s.key}`)}</h4>
                  <p style={{ fontSize: "0.875rem", color: "#B0AAA2", fontWeight: 300 }}>{t(`steps.${s.key}Desc`)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div className="cta-banner-bg relative overflow-hidden" style={{ borderRadius: "1.5rem", padding: "5rem 3rem", textAlign: "center" }}>
              <h2 style={{ color: "#080808", position: "relative", zIndex: 1 }}>{t("ctaTitle")}</h2>
              <p style={{ color: "rgba(8,8,8,0.65)", position: "relative", zIndex: 1, maxWidth: "28rem", margin: "1.25rem auto 2.5rem", fontSize: "1rem", fontWeight: 400 }}>
                {t("ctaDescription")}
              </p>
              <Link href="/get-involved" className="btn btn-white" style={{ position: "relative", zIndex: 1 }}>
                {t("ctaButton")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
