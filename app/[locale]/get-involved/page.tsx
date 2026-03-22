import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import {
  ArrowRight,
  Heart,
  Users,
  HandHelping,
  Handshake,
  Utensils,
  Dumbbell,
  Compass,
  FileText,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "getInvolved" });
  return {
    title: t("title"),
    description: t("subtitle"),
    keywords: ["get involved", "donate", "volunteer Ghana", "partnership", "Humble Royals", "Ehrenamt"],
  };
}

export default async function GetInvolvedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "getInvolved" });

  const cards = [
    { title: t("donateTitle"), desc: t("donateDesc"), cta: t("donateCta"), href: "/get-involved" as const, icon: <Heart size={24} className="text-gold" />, external: "https://gofund.me/63e6ef21" },
    { title: t("memberTitle"), desc: t("memberDesc"), cta: t("memberCta"), href: "/membership" as const, icon: <Users size={24} className="text-gold" /> },
    { title: t("volunteerTitle"), desc: t("volunteerDesc"), cta: t("volunteerCta"), href: "/events" as const, icon: <HandHelping size={24} className="text-gold" /> },
    { title: t("partnerTitle"), desc: t("partnerDesc"), cta: t("partnerCta"), href: "/contact" as const, icon: <Handshake size={24} className="text-gold" /> },
  ];

  const funding = [
    { title: t("training"), desc: t("trainingDesc"), icon: <Dumbbell size={20} className="text-gold" /> },
    { title: t("communityMeals"), desc: t("communityMealsDesc"), icon: <Utensils size={20} className="text-gold" /> },
    { title: t("mentorshipItem"), desc: t("mentorshipItemDesc"), icon: <Compass size={20} className="text-gold" /> },
    { title: t("careerPrep"), desc: t("careerPrepDesc"), icon: <FileText size={20} className="text-gold" /> },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/community-engagement.jpg" alt="Humble Royals community engagement and volunteer opportunities" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Involvement Cards ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "2rem" }}>
            {cards.map((card, i) => (
              <FadeUp key={card.title} delay={i * 100}>
                <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1.5rem", padding: "2.75rem 2.25rem", display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
                  <div style={{ width: "3.5rem", height: "3.5rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.75rem" }}>
                    {card.icon}
                  </div>
                  <h3 style={{ marginBottom: "0.75rem" }}>{card.title}</h3>
                  <p style={{ fontSize: "0.9375rem", marginBottom: "1.5rem", flex: 1, fontWeight: 300, lineHeight: 1.8 }}>{card.desc}</p>
                  {card.external ? (
                    <a href={card.external} target="_blank" rel="noopener noreferrer" className="btn btn-gold" style={{ alignSelf: "flex-start" }}>
                      {card.cta} <ArrowRight size={14} />
                    </a>
                  ) : (
                    <Link href={card.href} className="btn btn-gold" style={{ alignSelf: "flex-start" }}>
                      {card.cta} <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Funding Breakdown ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("fundingLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("fundingTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "2rem" }}>
            {funding.map((item, i) => (
              <FadeUp key={item.title} delay={i * 100}>
                <div className="feature-card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2.25rem 1.75rem", textAlign: "center", height: "100%" }}>
                  <div style={{ width: "3.25rem", height: "3.25rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                    {item.icon}
                  </div>
                  <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{item.title}</h4>
                  <p style={{ fontSize: "0.8125rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.7 }}>{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div className="cta-banner-bg relative overflow-hidden" style={{ borderRadius: "1.5rem", padding: "5rem 3rem", textAlign: "center" }}>
              <h2 style={{ color: "#080808", position: "relative", zIndex: 1 }}>{t("ctaTitle")}</h2>
              <div style={{ position: "relative", zIndex: 1, marginTop: "2.5rem" }}>
                <a href="https://gofund.me/63e6ef21" target="_blank" rel="noopener noreferrer" className="btn btn-white">
                  {t("ctaButton")} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
