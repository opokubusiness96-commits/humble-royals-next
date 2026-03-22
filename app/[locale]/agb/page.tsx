import { getTranslations } from "next-intl/server";
import FadeUp from "@/components/FadeUp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "agb" });

  return {
    title: t("title"),
  };
}

export default async function AGBPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "agb" });

  const sections = [
    {
      title: "§1 Geltungsbereich",
      text: "Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung der Website humble-royals.org, betrieben von Humble Royals e.V., Sven Hedin Straße 56, 14163 Berlin, Deutschland. Mit dem Zugriff auf und der Nutzung dieser Website erklären Sie sich mit diesen Bedingungen einverstanden.",
    },
    {
      title: "§2 Leistungen des Vereins",
      text: "Humble Royals e.V. ist ein gemeinnütziger eingetragener Verein mit dem Zweck der Förderung der Jugendhilfe, des Sports und der Bildung. Die auf dieser Website dargestellten Projekte und Programme dienen der Information über die Vereinsarbeit. Ein Rechtsanspruch auf bestimmte Leistungen besteht nicht.",
    },
    {
      title: "§3 Mitgliedschaft",
      text: "Die Mitgliedschaft im Verein richtet sich nach der Satzung des Humble Royals e.V. Mitgliedsbeiträge werden gemäß der jeweils gültigen Beitragsordnung erhoben. Die Kündigung der Mitgliedschaft ist jederzeit möglich und wird zum Ende des laufenden Abrechnungszeitraums wirksam.",
    },
    {
      title: "§4 Spenden",
      text: "Spenden an Humble Royals e.V. sind freiwillige Zuwendungen. Der Verein stellt auf Wunsch Spendenquittungen aus. Spenden werden ausschließlich für die satzungsgemäßen Zwecke des Vereins verwendet. Eine Rückerstattung von Spenden ist grundsätzlich ausgeschlossen.",
    },
    {
      title: "§5 Haftung",
      text: "Die Inhalte dieser Website werden mit größtmöglicher Sorgfalt erstellt. Humble Royals e.V. übernimmt jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte. Die Nutzung der Inhalte der Website erfolgt auf eigene Gefahr des Nutzers. Für Schäden, die durch die Nutzung oder Nichtnutzung der dargebotenen Informationen entstehen, haftet Humble Royals e.V. nur bei Vorsatz oder grober Fahrlässigkeit.",
    },
    {
      title: "§6 Externe Links",
      text: "Diese Website enthält Verknüpfungen zu Websites Dritter (externe Links). Diese Websites unterliegen der Haftung der jeweiligen Betreiber. Bei der erstmaligen Verknüpfung wurden die fremden Inhalte auf mögliche Rechtsverstöße überprüft. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar.",
    },
    {
      title: "§7 Urheberrecht",
      text: "Die auf dieser Website veröffentlichten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des Vereins. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.",
    },
    {
      title: "§8 Datenschutz",
      text: "Die Erhebung und Verarbeitung personenbezogener Daten erfolgt gemäß unserer Datenschutzerklärung, die unter /datenschutz abrufbar ist. Mit der Nutzung dieser Website erklären Sie sich mit der dort beschriebenen Datenverarbeitung einverstanden.",
    },
    {
      title: "§9 Änderungen der AGB",
      text: "Humble Royals e.V. behält sich das Recht vor, diese Allgemeinen Geschäftsbedingungen jederzeit zu ändern. Die geänderten Bedingungen werden auf dieser Website veröffentlicht. Durch die fortgesetzte Nutzung der Website nach Veröffentlichung der Änderungen erklären Sie sich mit den neuen Bedingungen einverstanden.",
    },
    {
      title: "§10 Schlussbestimmungen",
      text: "Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen davon unberührt. Anstelle der unwirksamen Bestimmung gilt eine wirksame Bestimmung als vereinbart, die dem wirtschaftlichen Zweck der unwirksamen Bestimmung am nächsten kommt.",
    },
    {
      title: "§11 Anwendbares Recht und Gerichtsstand",
      text: "Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Gerichtsstand ist Berlin, soweit gesetzlich zulässig.",
    },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[40vh] flex items-center justify-center bg-gradient-to-b from-medium-gray/50 to-black">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-32">
          <FadeUp>
            <h1 className="font-heading text-4xl sm:text-5xl text-warm-white font-bold mb-4">
              {t("title")}
            </h1>
            <p className="text-light-text text-lg">{t("subtitle")}</p>
          </FadeUp>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-12">
            {sections.map((section, i) => (
              <FadeUp key={i} delay={i * 30}>
                <div>
                  <h2 className="font-heading text-xl text-warm-white font-semibold mb-3 pb-2 border-b border-gold/20">
                    {section.title}
                  </h2>
                  <p className="text-light-text text-sm leading-relaxed">
                    {section.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp>
            <p className="text-muted-text text-xs mt-16 pt-8 border-t border-gold/10">
              Stand: März 2026 — Humble Royals e.V., Berlin
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
