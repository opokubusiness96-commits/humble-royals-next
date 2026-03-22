"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import {
  Send,
  Mail,
  MapPin,
  User,
  CheckCircle,
  Instagram,
} from "lucide-react";
import { useState } from "react";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.875rem 1rem",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "0.375rem",
  color: "#F5F0E8",
  fontSize: "0.9375rem",
  fontFamily: '"Outfit", sans-serif',
  transition: "border-color 0.4s cubic-bezier(0.22,1,0.36,1)",
};

const labelStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  color: "#E8E0D0",
  fontWeight: 600,
  marginBottom: "0.5rem",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  display: "block",
};

export default function ContactPage() {
  const t = useTranslations("contact");
  const [form, setForm] = useState({ name: "", email: "", subject: "general", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const subjects = ["donation", "membership", "volunteer", "partnership", "media", "general"] as const;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) { setSuccess(true); setForm({ name: "", email: "", subject: "general", message: "" }); }
    } catch { /* Handle error silently */ } finally { setLoading(false); }
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/community-engagement.jpg" alt="Contact Humble Royals Foundation" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Contact Form + Sidebar ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: "3.5rem" }}>
            {/* Form */}
            <div className="lg:col-span-2">
              <FadeUp>
                <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "1.5rem", padding: "2.5rem" }}>
                  {success ? (
                    <div className="flex flex-col items-center justify-center" style={{ gap: "1rem", padding: "3rem 0" }}>
                      <CheckCircle size={40} style={{ color: "#C9A84C" }} />
                      <p className="font-heading" style={{ fontSize: "1.25rem", fontWeight: 500, color: "#F5F0E8", textAlign: "center" }}>{t("formSuccess")}</p>
                    </div>
                  ) : (
                    <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }} onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1rem" }}>
                        <div><label style={labelStyle}>{t("formName")}</label><input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} /></div>
                        <div><label style={labelStyle}>{t("formEmail")}</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} /></div>
                      </div>
                      <div><label style={labelStyle}>{t("formSubject")}</label><select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} style={{ ...inputStyle, appearance: "none" }}>{subjects.map((s) => (<option key={s} value={s}>{t(`formSubjects.${s}`)}</option>))}</select></div>
                      <div><label style={labelStyle}>{t("formMessage")}</label><textarea rows={6} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputStyle, resize: "vertical", minHeight: "150px" }} /></div>
                      <button type="submit" disabled={loading} className="btn btn-gold" style={{ alignSelf: "flex-start", opacity: loading ? 0.5 : 1 }}><Send size={14} /> {t("formSubmit")}</button>
                    </form>
                  )}
                </div>
              </FadeUp>
            </div>

            {/* Sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <FadeUp delay={100}>
                <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem" }}>
                  <h3 style={{ marginBottom: "1.5rem" }}>{t("infoTitle")}</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div className="flex items-start" style={{ gap: "1rem", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "1.5rem" }}>
                      <div style={{ width: "2.5rem", height: "2.5rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Mail size={16} style={{ color: "#C9A84C" }} /></div>
                      <p style={{ fontSize: "0.875rem", color: "#F5F0E8", fontWeight: 500 }}>{t("email")}</p>
                    </div>
                    <div className="flex items-start" style={{ gap: "1rem", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "1.5rem" }}>
                      <div style={{ width: "2.5rem", height: "2.5rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><MapPin size={16} style={{ color: "#C9A84C" }} /></div>
                      <div>
                        <p style={{ fontSize: "0.875rem", color: "#F5F0E8", fontWeight: 500, marginBottom: "0.25rem" }}>{t("germanyOffice")}</p>
                        <p style={{ fontSize: "0.875rem", color: "#B0AAA2", fontWeight: 300 }}><User size={12} style={{ display: "inline", marginRight: "0.25rem" }} />{t("germanyPerson")}</p>
                      </div>
                    </div>
                    <div className="flex items-start" style={{ gap: "1rem" }}>
                      <div style={{ width: "2.5rem", height: "2.5rem", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><MapPin size={16} style={{ color: "#C9A84C" }} /></div>
                      <div>
                        <p style={{ fontSize: "0.875rem", color: "#F5F0E8", fontWeight: 500, marginBottom: "0.25rem" }}>{t("ghanaOffice")}</p>
                        <p style={{ fontSize: "0.875rem", color: "#B0AAA2", fontWeight: 300 }}><User size={12} style={{ display: "inline", marginRight: "0.25rem" }} />{t("ghanaPerson")}</p>
                        <p style={{ fontSize: "0.875rem", color: "#B0AAA2", fontWeight: 300 }}>{t("ghanaLocation")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={200}>
                <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem" }}>
                  <h3 style={{ marginBottom: "1.5rem" }}>{t("socialTitle")}</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <a href="https://instagram.com/humbleroyals.community" target="_blank" rel="noopener noreferrer" className="flex items-center" style={{ gap: "0.75rem", fontSize: "0.875rem", color: "#D0CBC3", fontWeight: 300 }}>
                      <Instagram size={16} style={{ color: "#C9A84C" }} /> {t("instagram1")}
                    </a>
                    <a href="https://instagram.com/jerome.deres.abbey" target="_blank" rel="noopener noreferrer" className="flex items-center" style={{ gap: "0.75rem", fontSize: "0.875rem", color: "#D0CBC3", fontWeight: 300 }}>
                      <Instagram size={16} style={{ color: "#C9A84C" }} /> {t("instagram2")} <span style={{ fontSize: "0.6875rem", color: "#B0AAA2", marginLeft: "0.25rem" }}>{t("instagram2Label")}</span>
                    </a>
                    <a href="https://instagram.com/david__opoku" target="_blank" rel="noopener noreferrer" className="flex items-center" style={{ gap: "0.75rem", fontSize: "0.875rem", color: "#D0CBC3", fontWeight: 300 }}>
                      <Instagram size={16} style={{ color: "#C9A84C" }} /> {t("instagram3")} <span style={{ fontSize: "0.6875rem", color: "#B0AAA2", marginLeft: "0.25rem" }}>{t("instagram3Label")}</span>
                    </a>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={300}>
                <div style={{ background: "rgba(201,168,76,0.05)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "1rem", padding: "2rem" }}>
                  <h3 style={{ marginBottom: "0.75rem" }}>{t("donateTitle")}</h3>
                  <a href="https://gofund.me/63e6ef21" target="_blank" rel="noopener noreferrer" className="btn btn-gold" style={{ marginTop: "0.5rem" }}>{t("donateCta")}</a>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
