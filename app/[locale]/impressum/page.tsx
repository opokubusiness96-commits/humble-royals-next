import { getTranslations } from "next-intl/server";
import FadeUp from "@/components/FadeUp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "impressum" });
  return {
    title: t("title"),
    description: "Impressum und rechtliche Hinweise der Humble Royals Foundation e.V.",
  };
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "impressum" });

  const sections = [
    { title: null, content: t("address") },
    { title: t("emailLabel"), content: t("email") },
    { title: t("registerLabel"), content: t("register") },
    { title: t("representedBy"), content: t("representedByName") },
    { title: t("liability"), content: t("liabilityText") },
    { title: t("links"), content: t("linksText") },
    { title: t("copyright"), content: t("copyrightText") },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative flex items-center"
        style={{ minHeight: "40vh", background: "linear-gradient(180deg, rgba(34,34,34,0.5) 0%, #080808 100%)" }}
      >
        <div className="relative z-10 w-full" style={{ maxWidth: "1200px", margin: "0 auto", padding: "6rem 2rem 4rem" }}>
          <FadeUp>
            <h1>{t("title")}</h1>
          </FadeUp>
        </div>
      </section>

      {/* ── Content ── */}
      <section style={{ padding: "7rem 0" }}>
        <div style={{ maxWidth: "48rem", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {sections.map((section, i) => (
              <FadeUp key={i} delay={i * 50}>
                <div>
                  {section.title && (
                    <h3 style={{ marginBottom: "0.75rem" }}>
                      {section.title}
                    </h3>
                  )}
                  <p style={{ lineHeight: 1.8, fontWeight: 300, whiteSpace: "pre-line" }}>
                    {section.content}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
