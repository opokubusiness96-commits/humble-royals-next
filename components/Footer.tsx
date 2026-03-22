import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer
      className="relative"
      style={{
        background: "#141414",
        borderTop: "1px solid rgba(201, 168, 76, 0.06)",
        padding: "5rem 0 2rem",
      }}
    >
      {/* Gold gradient line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2"
        style={{
          width: "40%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201, 168, 76, 0.15), transparent)",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Footer grid - 4 columns at md */}
        <div
          className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr]"
          style={{ gap: "2.5rem", marginBottom: "3rem" }}
        >
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center" style={{ gap: "0.35rem", marginBottom: "1.25rem" }}>
              <Image
                src="/images/logo-icon.png"
                alt="Humble Royals Foundation logo"
                width={36}
                height={36}
                className="rounded-full"
                style={{ objectFit: "cover" }}
              />
              <span
                className="font-heading"
                style={{ fontSize: "1.5rem", fontWeight: 500, color: "#fff" }}
              >
                <span style={{ color: "#C9A84C" }}>Humble</span>{" "}Royals
              </span>
            </Link>
            <p
              style={{
                fontSize: "0.875rem",
                color: "#B0AAA2",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              {t("description")}
            </p>
          </div>

          {/* Foundation links */}
          <div>
            <h4
              style={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#C9A84C",
                marginBottom: "1.5rem",
                fontFamily: '"Outfit", sans-serif',
              }}
            >
              {t("foundation")}
            </h4>
            <ul style={{ listStyle: "none" }}>
              {[
                { href: "/about" as const, label: t("foundation") },
                { href: "/impact" as const, label: "Impact" },
                { href: "/future-vision" as const, label: "Future Vision" },
                { href: "/contact" as const, label: "Contact" },
              ].map((item) => (
                <li key={item.href} style={{ marginBottom: "0.875rem" }}>
                  <Link
                    href={item.href}
                    style={{
                      fontSize: "0.875rem",
                      color: "#B0AAA2",
                      fontWeight: 300,
                      transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects links */}
          <div>
            <h4
              style={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#C9A84C",
                marginBottom: "1.5rem",
                fontFamily: '"Outfit", sans-serif',
              }}
            >
              {t("projectsCol")}
            </h4>
            <ul style={{ listStyle: "none" }}>
              {[
                { label: t("youthHandball") },
                { label: t("communityMeals") },
                { label: t("careerMentorship") },
              ].map((item) => (
                <li key={item.label} style={{ marginBottom: "0.875rem" }}>
                  <Link
                    href="/projects"
                    style={{
                      fontSize: "0.875rem",
                      color: "#B0AAA2",
                      fontWeight: 300,
                      transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved links */}
          <div>
            <h4
              style={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#C9A84C",
                marginBottom: "1.5rem",
                fontFamily: '"Outfit", sans-serif',
              }}
            >
              {t("getInvolvedCol")}
            </h4>
            <ul style={{ listStyle: "none" }}>
              <li style={{ marginBottom: "0.875rem" }}>
                <a
                  href="https://gofund.me/63e6ef21"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "0.875rem",
                    color: "#C9A84C",
                    fontWeight: 500,
                    transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  Donate
                </a>
              </li>
              {[
                { href: "/membership" as const, label: "Membership" },
                { href: "/events" as const, label: t("volunteerLink") },
                { href: "/get-involved" as const, label: "Partner" },
              ].map((item) => (
                <li key={item.href} style={{ marginBottom: "0.875rem" }}>
                  <Link
                    href={item.href}
                    style={{
                      fontSize: "0.875rem",
                      color: "#B0AAA2",
                      fontWeight: 300,
                      transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between"
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.04)",
            paddingTop: "2rem",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontSize: "0.75rem",
              color: "#B0AAA2",
              letterSpacing: "0.04em",
            }}
          >
            {t("copyright")}
          </p>
          <div className="flex items-center" style={{ gap: "1.5rem" }}>
            <Link
              href="/impressum"
              style={{
                fontSize: "0.75rem",
                color: "#B0AAA2",
                letterSpacing: "0.04em",
                transition: "color 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {t("impressum")}
            </Link>
            <Link
              href="/datenschutz"
              style={{
                fontSize: "0.75rem",
                color: "#B0AAA2",
                letterSpacing: "0.04em",
                transition: "color 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {t("datenschutz")}
            </Link>
            <Link
              href="/agb"
              style={{
                fontSize: "0.75rem",
                color: "#B0AAA2",
                letterSpacing: "0.04em",
                transition: "color 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {t("agb")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
