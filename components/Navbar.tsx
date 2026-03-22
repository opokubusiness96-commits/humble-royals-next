"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";

const navLinks = [
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "impact", href: "/impact" },
  { key: "futureVision", href: "/future-vision" },
  { key: "getInvolved", href: "/get-involved" },
  { key: "membership", href: "/membership" },
  { key: "events", href: "/events" },
  { key: "contact", href: "/contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function switchLocale(locale: "en" | "de") {
    router.replace(pathname, { locale });
  }

  return (
    <>
      <header
        className="sticky top-0 z-[100]"
        style={{
          background: "rgba(8, 8, 8, 0.92)",
          backdropFilter: "blur(24px) saturate(1.2)",
          WebkitBackdropFilter: "blur(24px) saturate(1.2)",
          borderBottom: "1px solid rgba(201, 168, 76, 0.08)",
        }}
      >
        <div
          className="flex items-center justify-between mx-auto"
          style={{ height: "4.5rem", maxWidth: "1200px", padding: "0 2rem" }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center" style={{ gap: "0.25rem" }}>
            <Image
              src="/images/logo-icon.png"
              alt="Humble Royals Foundation logo"
              width={44}
              height={44}
              className="rounded-full"
              style={{ width: "2.75rem", height: "2.75rem", objectFit: "cover", position: "relative", top: "2px" }}
            />
            <span
              className="font-heading"
              style={{
                fontSize: "1.375rem",
                fontWeight: 600,
                color: "#fff",
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: "#C9A84C" }}>Humble</span>{" "}Royals
            </span>
          </Link>

          {/* Desktop Nav Links - visible at 768px+ */}
          <nav className="hidden md:flex items-center flex-nowrap" style={{ gap: "0.1rem" }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  className="relative whitespace-nowrap"
                  style={{
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    color: isActive ? "#C9A84C" : "#D0CBC3",
                    padding: "0.5rem 0.55rem",
                    borderRadius: "0.375rem",
                    letterSpacing: "0.02em",
                    transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {t(link.key)}
                </Link>
              );
            })}

            {/* Language Toggle */}
            <div
              className="flex items-center"
              style={{
                gap: "0.25rem",
                marginLeft: "0.75rem",
                paddingLeft: "0.75rem",
                borderLeft: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <button
                onClick={() => switchLocale("en")}
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  color: currentLocale === "en" ? "#C9A84C" : "#B0AAA2",
                  padding: "0.3rem 0.5rem",
                  borderRadius: "0.375rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  background: currentLocale === "en" ? "rgba(201, 168, 76, 0.1)" : "transparent",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                EN
              </button>
              <button
                onClick={() => switchLocale("de")}
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  color: currentLocale === "de" ? "#C9A84C" : "#B0AAA2",
                  padding: "0.3rem 0.5rem",
                  borderRadius: "0.375rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  background: currentLocale === "de" ? "rgba(201, 168, 76, 0.1)" : "transparent",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                DE
              </button>
            </div>

            {/* Donate CTA */}
            <a
              href="https://gofund.me/63e6ef21"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.5rem 1.25rem",
                background: "#C9A84C",
                color: "#080808",
                fontSize: "0.75rem",
                fontWeight: 600,
                borderRadius: "100px",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                marginLeft: "0.5rem",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {t("donate")}
            </a>
          </nav>

          {/* Mobile hamburger - visible below 768px */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col"
            style={{
              gap: "5px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.5rem",
            }}
            aria-label="Toggle menu"
          >
            <span
              style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "#C9A84C",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <span
              style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "#C9A84C",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <span
              style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: "#C9A84C",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </button>
        </div>

        {/* Mobile dropdown menu - NOT full-screen overlay */}
        {mobileOpen && (
          <div
            style={{
              background: "#141414",
              borderBottom: "1px solid rgba(201, 168, 76, 0.08)",
              padding: "1.5rem 2rem",
            }}
          >
            {/* Mobile language toggle */}
            <div
              className="flex items-center"
              style={{
                gap: "0.5rem",
                paddingBottom: "1rem",
                marginBottom: "0.5rem",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <button
                onClick={() => switchLocale("en")}
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: currentLocale === "en" ? "#C9A84C" : "#B0AAA2",
                  padding: "0.4rem 0.75rem",
                  borderRadius: "0.375rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  background: currentLocale === "en" ? "rgba(201, 168, 76, 0.1)" : "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                EN
              </button>
              <button
                onClick={() => switchLocale("de")}
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: currentLocale === "de" ? "#C9A84C" : "#B0AAA2",
                  padding: "0.4rem 0.75rem",
                  borderRadius: "0.375rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  background: currentLocale === "de" ? "rgba(201, 168, 76, 0.1)" : "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                DE
              </button>
            </div>

            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  style={{
                    display: "block",
                    padding: "0.875rem 0",
                    fontWeight: 400,
                    color: isActive ? "#C9A84C" : "#D0CBC3",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
                    fontFamily: '"Cormorant Garamond", "Georgia", serif',
                    fontSize: "1.25rem",
                    transition: "color 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {t(link.key)}
                </Link>
              );
            })}

            {/* Mobile CTA */}
            <a
              href="https://gofund.me/63e6ef21"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                textAlign: "center",
                marginTop: "1rem",
                padding: "0.5rem 1.25rem",
                background: "#C9A84C",
                color: "#080808",
                fontSize: "0.8125rem",
                fontWeight: 600,
                fontFamily: '"Outfit", sans-serif',
                borderRadius: "100px",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {t("donate")}
            </a>
          </div>
        )}
      </header>
    </>
  );
}
