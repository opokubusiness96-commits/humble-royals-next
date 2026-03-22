"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  BarChart3,
  Users,
  Receipt,
} from "lucide-react";
import { useState } from "react";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", overflow: "hidden" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left"
        style={{ padding: "1.5rem", transition: "background 0.3s" }}
      >
        <span className="font-heading" style={{ fontSize: "1.125rem", fontWeight: 600, color: "#F5F0E8", paddingRight: "1rem" }}>
          {question}
        </span>
        <ChevronDown
          size={18}
          style={{ color: "#C9A84C", flexShrink: 0, transition: "transform 0.3s", transform: open ? "rotate(180deg)" : "rotate(0)" }}
        />
      </button>
      <div style={{ overflow: "hidden", transition: "max-height 0.3s, padding-bottom 0.3s", maxHeight: open ? "24rem" : "0", paddingBottom: open ? "1.5rem" : "0" }}>
        <p style={{ padding: "0 1.5rem", fontSize: "0.9375rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.8 }}>{answer}</p>
      </div>
    </div>
  );
}

export default function MembershipPage() {
  const t = useTranslations("membership");

  const tiers = [
    { key: "supporter" as const, featured: false },
    { key: "member" as const, featured: false },
    { key: "royal" as const, featured: true },
  ];

  const benefits = [
    { title: t("sustainable"), desc: t("sustainableDesc"), icon: <Heart size={20} className="text-gold" /> },
    { title: t("transparency"), desc: t("transparencyDesc"), icon: <BarChart3 size={20} className="text-gold" /> },
    { title: t("community"), desc: t("communityDesc"), icon: <Users size={20} className="text-gold" /> },
    { title: t("taxDeductible"), desc: t("taxDeductibleDesc"), icon: <Receipt size={20} className="text-gold" /> },
  ];

  const faqs = [
    { q: t("faq1Q"), a: t("faq1A") },
    { q: t("faq2Q"), a: t("faq2A") },
    { q: t("faq3Q"), a: t("faq3A") },
    { q: t("faq4Q"), a: t("faq4A") },
    { q: t("faq5Q"), a: t("faq5A") },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/team-group.jpg" alt="Humble Royals Foundation membership community" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Tier Cards ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div className="grid grid-cols-1 md:grid-cols-3 items-stretch" style={{ gap: "2rem" }}>
            {tiers.map((tier, i) => {
              const features: string[] = t.raw(`${tier.key}.features`);
              return (
                <FadeUp key={tier.key} delay={i * 100}>
                  <div
                    className={`relative flex flex-col ${tier.featured ? "tier-featured" : ""}`}
                    style={{
                      background: "#141414",
                      border: tier.featured ? "1px solid rgba(201,168,76,0.3)" : "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "1.5rem",
                      padding: "2.5rem 2rem",
                      textAlign: "center",
                      transition: "all 0.4s cubic-bezier(0.22,1,0.36,1)",
                      height: "100%",
                      boxShadow: tier.featured ? "0 8px 40px rgba(201,168,76,0.15)" : "none",
                    }}
                  >
                    {tier.featured && (
                      <span style={{
                        position: "absolute", top: "-0.75rem", left: "50%", transform: "translateX(-50%)",
                        background: "#C9A84C", color: "#080808", fontSize: "0.625rem", fontWeight: 700,
                        textTransform: "uppercase", letterSpacing: "0.1em", padding: "0.35rem 1.25rem",
                        borderRadius: "100px", fontFamily: '"Outfit", sans-serif', whiteSpace: "nowrap",
                      }}>
                        {t("bestValue")}
                      </span>
                    )}

                    <div className="font-heading" style={{ fontSize: "1.75rem", fontWeight: 500, color: "#F5F0E8", marginBottom: "0.5rem" }}>
                      {t(`${tier.key}.name`)}
                    </div>

                    <div style={{ marginBottom: "1.5rem" }} />

                    <div className="font-heading" style={{ fontSize: "3rem", fontWeight: 400, color: "#C9A84C", fontStyle: "italic", lineHeight: 1, marginBottom: "0.25rem" }}>
                      &euro;{t(`${tier.key}.price`)}
                    </div>
                    <p style={{ fontSize: "0.75rem", color: "#B0AAA2", marginBottom: "2rem", fontWeight: 300 }}>
                      {t("perMonth")}
                    </p>

                    {/* Divider */}
                    <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)", margin: "0 0 2rem" }} />

                    <ul style={{ textAlign: "left", marginBottom: "2rem", flex: 1, listStyle: "none" }}>
                      {features.map((feature: string) => (
                        <li key={feature} className="flex items-start" style={{ gap: "0.75rem", padding: "0.625rem 0", borderBottom: "1px solid rgba(255,255,255,0.03)", fontSize: "0.875rem", color: "#D0CBC3", fontWeight: 300 }}>
                          <Check size={14} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "0.15rem" }} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className={tier.featured ? "btn btn-gold" : "btn btn-outline"}
                      style={{ width: "100%", justifyContent: "center" }}
                    >
                      {t("joinNow")}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why Join ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("whyLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("whyTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: "2rem" }}>
            {benefits.map((b, i) => (
              <FadeUp key={b.title} delay={i * 100}>
                <div className="feature-card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2.25rem 1.75rem", textAlign: "center", height: "100%" }}>
                  <div style={{ width: "3.25rem", height: "3.25rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                    {b.icon}
                  </div>
                  <h4 className="font-heading" style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{b.title}</h4>
                  <p style={{ fontSize: "0.8125rem", color: "#B0AAA2", fontWeight: 300, lineHeight: 1.7 }}>{b.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp><h2 style={{ textAlign: "center", marginBottom: "3rem" }}>{t("faqTitle")}</h2></FadeUp>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {faqs.map((faq, i) => (
              <FadeUp key={i} delay={i * 50}>
                <FAQItem question={faq.q} answer={faq.a} />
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
