import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import TrackingLoader from "@/components/TrackingLoader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Humble Royals Foundation e.V. | Community Frankfurt & Ghana",
    template: "%s | Humble Royals Foundation",
  },
  description:
    "Humble Royals Foundation e.V. - Gemeinnütziger Verein in Frankfurt und Berlin. Jugendförderung, Ehrenamt, Community und Diaspora-Engagement in Ghana. Youth empowerment through sport, education, and community development.",
  keywords: [
    "Humble Royals",
    "gemeinnützig",
    "Frankfurt",
    "Ghana",
    "Verein",
    "Community",
    "Jugendförderung",
    "Ehrenamt",
    "Diaspora",
    "e.V.",
    "Berlin",
    "youth empowerment",
    "handball",
    "nonprofit",
    "Accra",
  ],
  authors: [{ name: "Humble Royals Foundation e.V." }],
  metadataBase: new URL("https://humble-royals.org"),
  openGraph: {
    siteName: "Humble Royals Foundation e.V.",
    type: "website",
    locale: "en",
    images: [{ url: "/images/team-group.jpg", width: 1200, height: 630, alt: "Humble Royals Foundation team" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Humble Royals Foundation e.V.",
    description:
      "Empowering Ghana's youth through sport, education, and community development.",
    images: ["/images/team-group.jpg"],
  },
};

// JSON-LD Structured Data for NonprofitOrganization
function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NonprofitOrganization",
    name: "Humble Royals Foundation e.V.",
    alternateName: "Humble Royals e.V.",
    url: "https://humble-royals.org",
    logo: "https://humble-royals.org/images/logo-icon.png",
    description:
      "Gemeinnütziger Verein (e.V.) empowering Ghana's youth through sport, education, community meals, and career mentorship. Based in Berlin, Germany with active projects in Accra, Ghana.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sven Hedin Straße 56",
      addressLocality: "Berlin",
      postalCode: "14163",
      addressCountry: "DE",
    },
    sameAs: [
      "https://instagram.com/humbleroyals.community",
    ],
    foundingDate: "2023",
    areaServed: [
      {
        "@type": "Place",
        name: "Accra, Ghana",
      },
      {
        "@type": "Place",
        name: "Berlin, Germany",
      },
      {
        "@type": "Place",
        name: "Frankfurt, Germany",
      },
    ],
    knowsAbout: [
      "Youth Empowerment",
      "Handball",
      "Community Development",
      "Career Mentorship",
      "Community Meals",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "de")) {
    notFound();
  }

  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <head>
        <StructuredData />
      </head>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#080808",
          color: "#D0CBC3",
          fontFamily: '"Outfit", sans-serif',
        }}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <TrackingLoader />
          <Navbar />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
