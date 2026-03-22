import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import {
  ArrowRight,
  Shield,
  GraduationCap,
  Swords,
  Building,
  Utensils,
  Compass,
  BookOpen,
  Droplets,
  Tractor,
  Users,
  CheckCircle,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return {
    title: t("title"),
    description: t("subtitle"),
    keywords: ["Humble Royals projects", "youth handball Ghana", "Cantonments", "community meals", "career mentorship", "Aboa Hills"],
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });

  const careerPaths = [
    { key: "school" as const, icon: <GraduationCap size={16} /> },
    { key: "police" as const, icon: <Shield size={16} /> },
    { key: "prison" as const, icon: <Building size={16} /> },
    { key: "military" as const, icon: <Swords size={16} /> },
  ];

  const aboaItems = [
    { key: "aboaVolunteer" as const, icon: <Users size={16} /> },
    { key: "aboaWell" as const, icon: <Droplets size={16} /> },
    { key: "aboaAgriculture" as const, icon: <Tractor size={16} /> },
  ];

  const programmes = [
    { title: t("meals"), desc: t("mealsDesc"), badge: t("mealsActive"), stat: t("mealsStat"), icon: <Utensils size={20} className="text-gold" />, active: true },
    { title: t("mentorship"), desc: t("mentorshipDesc"), badge: t("mentorshipActive"), stat: t("mentorshipStat"), icon: <Compass size={20} className="text-gold" />, active: true },
    { title: t("education"), desc: t("educationDesc"), badge: t("educationSoon"), stat: t("educationStat"), icon: <BookOpen size={20} className="text-gold" />, active: false },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/court-action.jpg" alt="Youth handball training session at Cantonments court Accra" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Flagship Project ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: "3.5rem" }}>
            <FadeUp>
              <div className="relative" style={{ aspectRatio: "4/3", borderRadius: "1rem", overflow: "hidden" }}>
                <Image src="/images/court-action.jpg" alt="Cantonments Youth Handball programme in action" fill className="object-cover" style={{ filter: "brightness(0.95) contrast(1.05)" }} />
                <div className="absolute top-4 left-4">
                  <span style={{ background: "#C9A84C", color: "#080808", fontSize: "0.625rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", padding: "0.375rem 1rem", borderRadius: "100px", fontFamily: '"Outfit", sans-serif' }}>{t("flagshipBadge")}</span>
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={100}>
              <div>
                <SectionLabel text={t("flagshipBadge")} />
                <h2 style={{ marginTop: "0.75rem", marginBottom: "1rem" }}>{t("flagshipTitle")}</h2>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.8, fontWeight: 300, marginBottom: "2rem" }}>{t("flagshipDescription")}</p>
                <h3 style={{ marginBottom: "1rem" }}>{t("careerPathways")}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {careerPaths.map((path) => (
                    <div key={path.key} className="flex items-center" style={{ gap: "0.75rem", color: "#D0CBC3", fontSize: "0.9375rem" }}>
                      <span style={{ color: "#C9A84C" }}>{path.icon}</span>
                      <span>{t(path.key)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Aboa Hills ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: "3.5rem" }}>
            <FadeUp>
              <div>
                <span className="label-badge">{t("aboaBadge")}</span>
                <h2 style={{ marginTop: "1.25rem", marginBottom: "1rem" }}>{t("aboaTitle")}</h2>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.8, fontWeight: 300, marginBottom: "2rem" }}>{t("aboaDescription")}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {aboaItems.map((item) => (
                    <div key={item.key} className="flex items-center" style={{ gap: "0.75rem", color: "#D0CBC3", fontSize: "0.9375rem" }}>
                      <span style={{ color: "#C9A84C" }}>{item.icon}</span>
                      <span>{t(item.key)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
            <FadeUp delay={100}>
              <div className="relative" style={{ aspectRatio: "4/3", borderRadius: "1rem", overflow: "hidden" }}>
                <Image src="/images/aboa-hills-community.jpeg" alt="Aboa Hills rural community development programme" fill className="object-cover" />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── All Programmes ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("allLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("allTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem" }}>
            {programmes.map((prog, i) => (
              <FadeUp key={prog.title} delay={i * 100}>
                <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%", display: "flex", flexDirection: "column" }}>
                  <div className="flex items-start justify-between" style={{ marginBottom: "1rem" }}>
                    {prog.icon}
                    <span style={{ fontSize: "0.625rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", padding: "0.375rem 1rem", borderRadius: "100px", fontFamily: '"Outfit", sans-serif', background: prog.active ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.06)", color: prog.active ? "#C9A84C" : "#B0AAA2", border: prog.active ? "1px solid rgba(201,168,76,0.2)" : "1px solid rgba(255,255,255,0.08)" }}>
                      {prog.badge}
                    </span>
                  </div>
                  <h3 style={{ marginBottom: "0.75rem" }}>{prog.title}</h3>
                  <p style={{ fontSize: "0.9375rem", fontWeight: 300, marginBottom: "1.25rem", flex: 1 }}>{prog.desc}</p>
                  <div className="flex items-center" style={{ gap: "0.5rem", fontSize: "0.75rem", color: "#C9A84C", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    <CheckCircle size={14} />
                    {prog.stat}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Family Image ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", textAlign: "center" }}>
          <FadeUp><h2 style={{ marginBottom: "2.5rem" }}>{t("familyTitle")}</h2></FadeUp>
          <FadeUp delay={100}>
            <div className="relative" style={{ aspectRatio: "21/9", borderRadius: "1.5rem", overflow: "hidden" }}>
              <Image src="/images/team-group.jpg" alt="The Humble Royals Foundation family team photo" fill className="object-cover" />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <div className="cta-banner-bg relative overflow-hidden" style={{ borderRadius: "1.5rem", padding: "5rem 3rem", textAlign: "center" }}>
              <h2 style={{ color: "#080808", position: "relative", zIndex: 1 }}>{t("ctaTitle")}</h2>
              <p style={{ color: "rgba(8,8,8,0.65)", position: "relative", zIndex: 1, maxWidth: "28rem", margin: "1.25rem auto 2.5rem", fontSize: "1rem", fontWeight: 400 }}>{t("ctaDescription")}</p>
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
