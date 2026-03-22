import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import ImpactCounter from "@/components/ImpactCounter";
import { ArrowRight } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "impact" });
  return {
    title: t("title"),
    description: t("subtitle"),
    keywords: ["Humble Royals impact", "community impact Ghana", "youth development results", "testimonials"],
  };
}

export default async function ImpactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "impact" });

  const stories = [
    { titleKey: "story1Title" as const, bodyKey: "story1" as const },
    { titleKey: "story2Title" as const, bodyKey: "story2" as const },
    { titleKey: "story3Title" as const, bodyKey: "story3" as const },
  ];

  const gallery = [
    { src: "/images/aboa-community-elders.jpeg", alt: t("gallery1") },
    { src: "/images/aboa-hills-community.jpeg", alt: t("gallery2") },
    { src: "/images/team-group.jpg", alt: t("gallery3") },
    { src: "/images/aboa-village-life.jpeg", alt: t("gallery4") },
  ];

  const testimonials = [
    { textKey: "testimonial1" as const, authorKey: "testimonial1Author" as const },
    { textKey: "testimonial2" as const, authorKey: "testimonial2Author" as const },
    { textKey: "testimonial3" as const, authorKey: "testimonial3Author" as const },
    { textKey: "testimonial4" as const, authorKey: "testimonial4Author" as const },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/community-meal.jpg" alt="Humble Royals community impact and meal programme" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Impact Bar Stats ── */}
      <section className="section-dark-glow" style={{ background: "#141414", borderTop: "1px solid rgba(201,168,76,0.08)", borderBottom: "1px solid rgba(201,168,76,0.08)", padding: "4rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: "2rem", textAlign: "center" }}>
              <ImpactCounter number={t("stats.youthNum")} suffix="+" label={t("stats.youth")} />
              <ImpactCounter number={t("stats.mealsNum")} suffix="+" label={t("stats.meals")} />
              <ImpactCounter number={t("stats.careersNum")} suffix="+" label={t("stats.careers")} />
              <ImpactCounter number={t("stats.sessionsNum")} suffix="+" label={t("stats.sessions")} />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Success Stories ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("storiesLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("storiesTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem" }}>
            {stories.map((story, i) => (
              <FadeUp key={story.titleKey} delay={i * 100}>
                <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%" }}>
                  <h3 style={{ marginBottom: "0.75rem" }}>{t(story.titleKey)}</h3>
                  <p style={{ fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.8 }}>{t(story.bodyKey)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp><h2 style={{ marginBottom: "3rem", textAlign: "center" }}>{t("galleryTitle")}</h2></FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: "0.75rem" }}>
            {gallery.map((img, i) => (
              <FadeUp key={img.src} delay={i * 100}>
                <div className="relative group" style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "1" }}>
                  <Image src={img.src} alt={img.alt} fill className="object-cover" style={{ transition: "transform 0.8s cubic-bezier(0.22,1,0.36,1)", filter: "brightness(0.85) contrast(1.05) saturate(0.9)" }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.9) 100%)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "1.25rem", transition: "opacity 0.4s cubic-bezier(0.22,1,0.36,1)" }}>
                    <h4 className="font-heading" style={{ fontSize: "1rem", fontWeight: 500 }}>{img.alt}</h4>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("testimonialsLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("testimonialsTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2rem" }}>
            {testimonials.map((item, i) => (
              <FadeUp key={item.textKey} delay={i * 100}>
                <div className="testimonial-card relative" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "0 1rem 1rem 0", padding: "2.25rem" }}>
                  <p className="font-heading" style={{ fontStyle: "italic", fontSize: "1.0625rem", lineHeight: 1.8, marginBottom: "1.5rem", paddingTop: "1.5rem", color: "#E8E0D0", fontWeight: 400 }}>
                    &ldquo;{t(item.textKey)}&rdquo;
                  </p>
                  <p style={{ fontSize: "0.8125rem", fontWeight: 600, color: "#C9A84C", fontFamily: '"Outfit", sans-serif' }}>
                    {t(item.authorKey)}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Partners ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", textAlign: "center" }}>
          <FadeUp>
            <h2 style={{ marginBottom: "1.5rem" }}>{t("partnersTitle")}</h2>
            <p style={{ fontSize: "0.875rem", color: "#B0AAA2" }}>
              Ghana Police Service &middot; Ghana Prison Service &middot; Ghana Armed Forces &middot; GLS Gemeinschaftsbank
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div className="cta-banner-bg relative overflow-hidden" style={{ borderRadius: "1.5rem", padding: "5rem 3rem", textAlign: "center" }}>
              <h2 style={{ color: "#080808", position: "relative", zIndex: 1 }}>{t("ctaTitle")}</h2>
              <div style={{ position: "relative", zIndex: 1, marginTop: "2.5rem" }}>
                <Link href="/get-involved" className="btn btn-white">
                  {t("ctaButton")}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
