import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import {
  ArrowRight,
  Stethoscope,
  Wrench,
  MapPin,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  CheckCircle,
  UserCheck,
  Briefcase,
  Plane,
  Home,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "futureVision" });
  return {
    title: t("title"),
    description: t("subtitle"),
    keywords: ["future vision", "Humble Royals", "tandem projects", "Ghana expansion", "medical vocational", "scholarship"],
  };
}

export default async function FutureVisionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "futureVision" });

  const medicalItems: string[] = t.raw("medicalItems");
  const vocationalItems: string[] = t.raw("vocationalItems");

  const regions = [
    { key: "region1" as const, descKey: "region1Desc" as const },
    { key: "region2" as const, descKey: "region2Desc" as const },
    { key: "region3" as const, descKey: "region3Desc" as const },
  ];

  const futureProgrammes = [
    { title: t("scholarship"), date: t("scholarshipDate"), desc: t("scholarshipDesc"), icon: <GraduationCap size={20} className="text-gold" /> },
    { title: t("health"), date: t("healthDate"), desc: t("healthDesc"), icon: <HeartPulse size={20} className="text-gold" /> },
    { title: t("enterprise"), date: t("enterpriseDate"), desc: t("enterpriseDesc"), icon: <Lightbulb size={20} className="text-gold" /> },
  ];

  const tandemSteps = [
    { key: "step1" as const, descKey: "step1Desc" as const, icon: <UserCheck size={20} className="text-gold" /> },
    { key: "step2" as const, descKey: "step2Desc" as const, icon: <Briefcase size={20} className="text-gold" /> },
    { key: "step3" as const, descKey: "step3Desc" as const, icon: <Plane size={20} className="text-gold" /> },
    { key: "step4" as const, descKey: "step4Desc" as const, icon: <Home size={20} className="text-gold" /> },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/aboa-village-palms.jpeg" alt="Future vision for Humble Royals Foundation expansion" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Vision Overview ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <h2 style={{ marginBottom: "1.5rem" }}>{t("overviewTitle")}</h2>
            <p style={{ fontSize: "0.9375rem", maxWidth: "48rem", lineHeight: 1.8, fontWeight: 300 }}>{t("overviewDescription")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── Tandem Projects ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("tandemLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("tandemTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2rem" }}>
            <FadeUp delay={100}>
              <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%" }}>
                <Stethoscope size={24} style={{ color: "#C9A84C", marginBottom: "1rem" }} />
                <h3 style={{ marginBottom: "0.25rem" }}>{t("medical")}</h3>
                <p style={{ color: "#C9A84C", fontSize: "0.875rem", marginBottom: "1.5rem" }}>{t("medicalDesc")}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {medicalItems.map((item: string) => (
                    <li key={item} className="flex items-start" style={{ gap: "0.75rem", fontSize: "0.875rem", color: "#D0CBC3", fontWeight: 300 }}>
                      <CheckCircle size={14} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "0.15rem" }} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
            <FadeUp delay={200}>
              <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%" }}>
                <Wrench size={24} style={{ color: "#C9A84C", marginBottom: "1rem" }} />
                <h3 style={{ marginBottom: "0.25rem" }}>{t("vocational")}</h3>
                <p style={{ color: "#C9A84C", fontSize: "0.875rem", marginBottom: "1.5rem" }}>{t("vocationalDesc")}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {vocationalItems.map((item: string) => (
                    <li key={item} className="flex items-start" style={{ gap: "0.75rem", fontSize: "0.875rem", color: "#D0CBC3", fontWeight: 300 }}>
                      <CheckCircle size={14} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "0.15rem" }} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── Expansion Map ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("expansionLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("expansionTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem" }}>
            {regions.map((region, i) => (
              <FadeUp key={region.key} delay={i * 100}>
                <div className="feature-card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2.25rem 1.75rem", textAlign: "center", height: "100%" }}>
                  <div style={{ width: "3.25rem", height: "3.25rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                    <MapPin size={20} style={{ color: "#C9A84C" }} />
                  </div>
                  <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t(region.key)}</h4>
                  <p style={{ fontSize: "0.8125rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.7 }}>{t(region.descKey)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Future Programmes ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("futureLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("futureTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem" }}>
            {futureProgrammes.map((prog, i) => (
              <FadeUp key={prog.title} delay={i * 100}>
                <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%" }}>
                  <div className="flex items-start justify-between" style={{ marginBottom: "1rem" }}>
                    {prog.icon}
                    <span style={{ fontSize: "0.625rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", padding: "0.375rem 1rem", borderRadius: "100px", background: "rgba(201,168,76,0.1)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.2)" }}>{prog.date}</span>
                  </div>
                  <h3 style={{ marginBottom: "0.75rem" }}>{prog.title}</h3>
                  <p style={{ fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.8 }}>{prog.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── How Tandem Works ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("howLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("howTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "2rem" }}>
            {tandemSteps.map((step, i) => (
              <FadeUp key={step.key} delay={i * 100}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ width: "3.5rem", height: "3.5rem", background: "transparent", border: "1.5px solid rgba(201,168,76,0.3)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem", fontFamily: '"Cormorant Garamond", serif', fontSize: "1.5rem", fontWeight: 400, color: "#C9A84C", fontStyle: "italic" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{t(step.key)}</h4>
                  <p style={{ fontSize: "0.875rem", color: "#B0AAA2", fontWeight: 300 }}>{t(step.descKey)}</p>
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
                <Link href="/contact" className="btn btn-white">
                  {t("ctaButton")} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
