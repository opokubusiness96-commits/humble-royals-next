"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import SectionLabel from "@/components/SectionLabel";
import FadeUp from "@/components/FadeUp";
import ImpactCounter from "@/components/ImpactCounter";
import {
  Calendar,
  MapPin,
  Globe,
  Users,
  GraduationCap,
  Send,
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

export default function EventsPage() {
  const t = useTranslations("events");
  const [volunteerForm, setVolunteerForm] = useState({ name: "", email: "", phone: "", date: "", skills: [] as string[], type: "onsite", message: "" });
  const [partnerForm, setPartnerForm] = useState({ org: "", contact: "", email: "", type: "financial", message: "" });

  const events = [
    { key: "handball" as const, badge: "Weekly", date: "Every Saturday", location: "Cantonments, Accra" },
    { key: "meal" as const, badge: "Monthly", date: "Last Sunday of Month", location: "Cantonments, Accra" },
    { key: "paddle" as const, badge: "Fundraiser", date: "April 2026", location: "Berlin, Germany" },
    { key: "fundraising" as const, badge: "Fundraiser", date: "May 2026", location: "Frankfurt, Germany" },
    { key: "camp" as const, badge: "Annual", date: "July 2026", location: "Accra, Ghana" },
  ];

  const pastGallery = [
    { src: "/images/court-action.jpg", key: "training" as const },
    { src: "/images/aboa-hills-community.jpeg", key: "aboa" as const },
    { src: "/images/mentorship-officer.jpg", key: "mentorship" as const },
    { src: "/images/team-group.jpg", key: "team" as const },
  ];

  const skillOptions = ["coaching", "teaching", "social", "design", "translation", "fundraising", "other"] as const;
  const partnerTypes = ["financial", "cobranded", "inkind", "joint", "media", "other"] as const;

  function toggleSkill(skill: string) {
    setVolunteerForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }));
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden flex items-center" style={{ minHeight: "50vh", background: "#080808" }}>
        <div className="absolute inset-0" style={{ opacity: 0.4 }}>
          <Image src="/images/court-action.jpg" alt="Humble Royals events and volunteer programmes" fill priority className="object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.4) 40%, rgba(8,8,8,0.95) 100%), linear-gradient(90deg, rgba(8,8,8,0.6) 0%, transparent 50%)" }} />
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp><span className="label-badge">{t("badge")}</span></FadeUp>
          <FadeUp delay={150}><h1 style={{ marginTop: "1.25rem", maxWidth: "14ch" }}>{t("title")}</h1></FadeUp>
          <FadeUp delay={300}><p style={{ fontSize: "clamp(1rem, 1.5vw, 1.125rem)", maxWidth: "32rem", marginTop: "1.5rem", lineHeight: 1.8, fontWeight: 300 }}>{t("subtitle")}</p></FadeUp>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("upcomingLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("upcomingTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: "2rem" }}>
            {events.map((evt, i) => (
              <FadeUp key={evt.key} delay={i * 100}>
                <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%", display: "flex", flexDirection: "column" }}>
                  <span style={{ alignSelf: "flex-start", background: "#C9A84C", color: "#080808", fontSize: "0.625rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", padding: "0.375rem 1rem", borderRadius: "100px", fontFamily: '"Outfit", sans-serif', marginBottom: "1rem" }}>{evt.badge}</span>
                  <h3 style={{ marginBottom: "0.75rem" }}>{t(`${evt.key}.title`)}</h3>
                  <p style={{ fontSize: "0.9375rem", fontWeight: 300, marginBottom: "1.25rem", flex: 1 }}>{t(`${evt.key}.description`)}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem" }}>
                    <div className="flex items-center" style={{ gap: "0.5rem" }}><Calendar size={14} style={{ color: "#C9A84C" }} /> {evt.date}</div>
                    <div className="flex items-center" style={{ gap: "0.5rem" }}><MapPin size={14} style={{ color: "#C9A84C" }} /> {evt.location}</div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Past Events Gallery ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("pastLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("pastTitle")}</h2>
          </FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: "0.75rem" }}>
            {pastGallery.map((img, i) => (
              <FadeUp key={img.key} delay={i * 100}>
                <div className="relative group" style={{ borderRadius: "0.75rem", overflow: "hidden", aspectRatio: "1" }}>
                  <Image src={img.src} alt={t(`pastGallery.${img.key}`)} fill className="object-cover" style={{ filter: "brightness(0.85) contrast(1.05) saturate(0.9)", transition: "transform 0.8s cubic-bezier(0.22,1,0.36,1)" }} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(8,8,8,0.9) 100%)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "1.25rem", transition: "opacity 0.4s" }}>
                    <h4 className="font-heading" style={{ fontSize: "1rem", fontWeight: 500 }}>{t(`pastGallery.${img.key}`)}</h4>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Volunteer Programme ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("volunteerLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("volunteerTitle")}</h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "2rem", marginBottom: "4rem" }}>
            <FadeUp delay={100}>
              <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%" }}>
                <Globe size={24} style={{ color: "#C9A84C", marginBottom: "1rem" }} />
                <h3 style={{ marginBottom: "0.75rem" }}>{t("volunteerGhana")}</h3>
                <p style={{ fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.8 }}>{t("volunteerGhanaDesc")}</p>
              </div>
            </FadeUp>
            <FadeUp delay={200}>
              <div className="card-hover" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", height: "100%" }}>
                <Users size={24} style={{ color: "#C9A84C", marginBottom: "1rem" }} />
                <h3 style={{ marginBottom: "0.75rem" }}>{t("volunteerGermany")}</h3>
                <p style={{ fontSize: "0.9375rem", fontWeight: 300, lineHeight: 1.8 }}>{t("volunteerGermanyDesc")}</p>
              </div>
            </FadeUp>
          </div>

          {/* Volunteer Form */}
          <FadeUp>
            <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "1.5rem", padding: "2.5rem", maxWidth: "48rem", margin: "0 auto" }}>
              <h3 style={{ marginBottom: "2rem" }}>{t("applyTitle")}</h3>
              <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }} onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1rem" }}>
                  <div><label style={labelStyle}>{t("formName")}</label><input type="text" required value={volunteerForm.name} onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })} style={inputStyle} /></div>
                  <div><label style={labelStyle}>{t("formEmail")}</label><input type="email" required value={volunteerForm.email} onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })} style={inputStyle} /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1rem" }}>
                  <div><label style={labelStyle}>{t("formPhone")}</label><input type="tel" value={volunteerForm.phone} onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })} style={inputStyle} /></div>
                  <div><label style={labelStyle}>{t("formDate")}</label><input type="date" value={volunteerForm.date} onChange={(e) => setVolunteerForm({ ...volunteerForm, date: e.target.value })} style={inputStyle} /></div>
                </div>
                <div>
                  <label style={labelStyle}>{t("formSkills")}</label>
                  <div className="flex flex-wrap" style={{ gap: "0.75rem" }}>
                    {skillOptions.map((skill) => (
                      <button key={skill} type="button" onClick={() => toggleSkill(skill)} style={{ padding: "0.5rem 1rem", fontSize: "0.875rem", borderRadius: "0.375rem", border: volunteerForm.skills.includes(skill) ? "1px solid #C9A84C" : "1px solid rgba(255,255,255,0.08)", background: volunteerForm.skills.includes(skill) ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.03)", color: volunteerForm.skills.includes(skill) ? "#C9A84C" : "#D0CBC3", cursor: "pointer", transition: "all 0.3s" }}>
                        {t(`formSkillsOptions.${skill}`)}
                      </button>
                    ))}
                  </div>
                </div>
                <div><label style={labelStyle}>{t("formType")}</label><select value={volunteerForm.type} onChange={(e) => setVolunteerForm({ ...volunteerForm, type: e.target.value })} style={{ ...inputStyle, appearance: "none" }}><option value="onsite">{t("formOnsite")}</option><option value="remote">{t("formRemote")}</option><option value="both">{t("formBoth")}</option></select></div>
                <div><label style={labelStyle}>{t("formMessage")}</label><textarea rows={4} value={volunteerForm.message} onChange={(e) => setVolunteerForm({ ...volunteerForm, message: e.target.value })} style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }} /></div>
                <button type="submit" className="btn btn-gold" style={{ alignSelf: "flex-start" }}><Send size={14} /> {t("formSubmit")}</button>
              </form>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── School Programme ── */}
      <section className="section-dark-glow" style={{ padding: "7rem 0", background: "#141414" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("schoolLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "3rem" }}>{t("schoolTitle")}</h2>
          </FadeUp>
          <FadeUp delay={100}>
            <div style={{ background: "#141414", borderTop: "1px solid rgba(201,168,76,0.08)", borderBottom: "1px solid rgba(201,168,76,0.08)", padding: "4rem 0", marginBottom: "2rem" }}>
              <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: "2rem", textAlign: "center" }}>
                <ImpactCounter number={t("schoolStudentsNum").replace("+", "")} suffix="+" label={t("schoolStudents")} />
                <ImpactCounter number={t("schoolPartnersNum")} suffix="" label={t("schoolPartners")} />
                <ImpactCounter number={t("schoolSessionsNum").replace("x", "")} suffix="x" label={t("schoolSessions")} />
                <ImpactCounter number={t("schoolCareersNum").replace("+", "")} suffix="+" label={t("schoolCareers")} />
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={200}>
            <div className="flex flex-col sm:flex-row items-center justify-between" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "1rem", padding: "2rem", gap: "1.5rem" }}>
              <div className="flex items-center" style={{ gap: "1rem" }}>
                <GraduationCap size={28} style={{ color: "#C9A84C" }} />
                <div>
                  <h3>{t("sponsorStudent")}</h3>
                  <p style={{ fontSize: "0.875rem", color: "#B0AAA2" }}>&euro;{t("sponsorAmount")}{t("sponsorPer")}</p>
                </div>
              </div>
              <a href="https://gofund.me/63e6ef21" target="_blank" rel="noopener noreferrer" className="btn btn-gold">{t("sponsorStudent")}</a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Partnership Enquiry ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto", padding: "0 2rem" }}>
          <FadeUp>
            <SectionLabel text={t("partnerLabel")} />
            <h2 style={{ marginTop: "0.75rem", marginBottom: "2rem" }}>{t("partnerTitle")}</h2>
          </FadeUp>
          <FadeUp delay={100}>
            <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "1.5rem", padding: "2.5rem" }}>
              <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }} onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1rem" }}>
                  <div><label style={labelStyle}>{t("partnerOrg")}</label><input type="text" required value={partnerForm.org} onChange={(e) => setPartnerForm({ ...partnerForm, org: e.target.value })} style={inputStyle} /></div>
                  <div><label style={labelStyle}>{t("partnerContact")}</label><input type="text" required value={partnerForm.contact} onChange={(e) => setPartnerForm({ ...partnerForm, contact: e.target.value })} style={inputStyle} /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "1rem" }}>
                  <div><label style={labelStyle}>{t("partnerEmail")}</label><input type="email" required value={partnerForm.email} onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })} style={inputStyle} /></div>
                  <div><label style={labelStyle}>{t("partnerType")}</label><select value={partnerForm.type} onChange={(e) => setPartnerForm({ ...partnerForm, type: e.target.value })} style={{ ...inputStyle, appearance: "none" }}>{partnerTypes.map((pt) => (<option key={pt} value={pt}>{t(`partnerTypes.${pt}`)}</option>))}</select></div>
                </div>
                <div><label style={labelStyle}>{t("partnerMessage")}</label><textarea rows={4} value={partnerForm.message} onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })} style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }} /></div>
                <button type="submit" className="btn btn-gold" style={{ alignSelf: "flex-start" }}><Send size={14} /> {t("partnerSubmit")}</button>
              </form>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
