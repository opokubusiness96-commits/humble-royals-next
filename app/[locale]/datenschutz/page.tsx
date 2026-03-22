import { getTranslations } from "next-intl/server";
import FadeUp from "@/components/FadeUp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "datenschutz" });

  return {
    title: t("title"),
  };
}

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "datenschutz" });

  const sections = [
    {
      title: "1. Datenschutz auf einen Blick",
      subsections: [
        {
          heading: "Allgemeine Hinweise",
          text: "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer nachstehenden Datenschutzerklärung.",
        },
        {
          heading: "Datenerfassung auf dieser Website",
          text: "Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber: Humble Royals e.V., Sven Hedin Straße 56, 14163 Berlin. E-Mail: we-are-humbleroyals@gmx.net",
        },
      ],
    },
    {
      title: "2. Hosting",
      subsections: [
        {
          heading: "Vercel",
          text: "Wir hosten unsere Website bei Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Wenn Sie unsere Website besuchen, werden Ihre personenbezogenen Daten auf den Servern von Vercel verarbeitet. Hierbei können auch personenbezogene Daten an den Mutterkonzern von Vercel in die USA übermittelt werden. Die Datenübertragung in die USA wird auf die EU-Standardvertragsklauseln gestützt. Details finden Sie in der Datenschutzerklärung von Vercel: https://vercel.com/legal/privacy-policy",
        },
      ],
    },
    {
      title: "3. Allgemeine Hinweise und Pflichtinformationen (DSGVO)",
      subsections: [
        {
          heading: "Datenschutz",
          text: "Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung. Die Nutzung unserer Website ist in der Regel ohne Angabe personenbezogener Daten möglich.",
        },
        {
          heading: "Ihre Rechte nach DSGVO",
          text: "Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden: we-are-humbleroyals@gmx.net",
        },
        {
          heading: "Recht auf Datenübertragbarkeit",
          text: "Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.",
        },
        {
          heading: "Widerspruch gegen Werbemails",
          text: "Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit widersprochen.",
        },
      ],
    },
    {
      title: "4. Datenerfassung auf dieser Website",
      subsections: [
        {
          heading: "Server-Log-Dateien",
          text: "Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind: Browsertyp und Browserversion, verwendetes Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage, IP-Adresse. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.",
        },
        {
          heading: "Kontaktformular",
          text: "Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO.",
        },
        {
          heading: "E-Mail-Kontakt / Newsletter",
          text: "Wenn Sie sich für unseren Newsletter anmelden, wird Ihre E-Mail-Adresse für den Versand des Newsletters verwendet. Wir verwenden Mailchimp als Newsletter-Dienst. Ihre Daten werden hierfür an Mailchimp (The Rocket Science Group LLC, USA) übertragen. Sie können den Newsletter jederzeit abbestellen. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.",
        },
      ],
    },
    {
      title: "5. Cookies und Analyse-Tools",
      subsections: [
        {
          heading: "Google Analytics 4 (GA4)",
          text: "Diese Website nutzt Google Analytics 4, einen Webanalysedienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics verwendet Cookies, die eine Analyse der Benutzung der Website ermöglichen. Die durch das Cookie erzeugten Informationen über Ihre Benutzung dieser Website werden in der Regel an einen Server von Google übertragen. Wir haben die IP-Anonymisierung aktiviert. Die Nutzung erfolgt nur mit Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO über unser Cookie-Banner.",
        },
        {
          heading: "Meta Pixel (Facebook Pixel)",
          text: "Diese Website nutzt das Meta Pixel (ehemals Facebook Pixel) der Meta Platforms Ireland Ltd., 4 Grand Canal Square, Dublin 2, Irland. Das Meta Pixel ermöglicht es, das Verhalten von Nutzern nachzuverfolgen, nachdem diese auf eine Meta-Werbeanzeige geklickt haben. Die Nutzung erfolgt nur mit Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO über unser Cookie-Banner.",
        },
        {
          heading: "Cookie-Einwilligung",
          text: "Beim ersten Besuch unserer Website wird Ihnen ein Cookie-Banner angezeigt. Analyse- und Marketing-Cookies werden erst nach Ihrer ausdrücklichen Einwilligung gesetzt. Sie können Ihre Einwilligung jederzeit widerrufen.",
        },
      ],
    },
    {
      title: "6. Zuständige Aufsichtsbehörde",
      subsections: [
        {
          heading: "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
          text: "Friedrichstr. 219, 10969 Berlin\nTelefon: 030 13889-0\nE-Mail: mailbox@datenschutz-berlin.de\nWebsite: https://www.datenschutz-berlin.de",
        },
      ],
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
          <div className="space-y-16">
            {sections.map((section, i) => (
              <FadeUp key={i} delay={i * 30}>
                <div>
                  <h2 className="font-heading text-2xl text-warm-white font-semibold mb-6 pb-3 border-b border-gold/20">
                    {section.title}
                  </h2>
                  <div className="space-y-6">
                    {section.subsections.map((sub, j) => (
                      <div key={j}>
                        <h3 className="font-heading text-lg text-gold font-semibold mb-2">
                          {sub.heading}
                        </h3>
                        <p className="text-light-text text-sm leading-relaxed whitespace-pre-line">
                          {sub.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp>
            <p className="text-muted-text text-xs mt-16 pt-8 border-t border-gold/10">
              Stand: März 2026
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
