"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Copy, Check, CreditCard, Building2, FileText } from "lucide-react";

type Tab = "bank" | "sepa" | "card";

export default function DonateSection() {
  const t = useTranslations("home.donateBanner");
  const [activeTab, setActiveTab] = useState<Tab>("bank");
  const [copied, setCopied] = useState(false);

  async function copyIban() {
    try {
      await navigator.clipboard.writeText("DE71430609671352691700");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silently
    }
  }

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    {
      key: "bank",
      label: t("bankTransfer"),
      icon: <Building2 size={14} />,
    },
    {
      key: "sepa",
      label: t("sepaLastschrift"),
      icon: <FileText size={14} />,
    },
    {
      key: "card",
      label: t("creditCard"),
      icon: <CreditCard size={14} />,
    },
  ];

  return (
    <div
      style={{
        background: "#141414",
        border: "1px solid rgba(201, 168, 76, 0.2)",
        borderRadius: "1rem",
        overflow: "hidden",
        width: "100%",
        maxWidth: "480px",
        textAlign: "left",
      }}
    >
      {/* Tabs */}
      <div
        className="flex"
        style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              flex: 1,
              padding: "0.875rem 1rem",
              textAlign: "center",
              fontSize: "0.8125rem",
              fontWeight: 600,
              fontFamily: '"Outfit", sans-serif',
              color: activeTab === tab.key ? "#C9A84C" : "#B0AAA2",
              background: activeTab === tab.key ? "rgba(201, 168, 76, 0.05)" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              letterSpacing: "0.02em",
              boxShadow: activeTab === tab.key ? "inset 0 -2px 0 #C9A84C" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
            }}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ padding: "1.5rem" }}>
        {activeTab === "bank" && (
          <div>
            <div
              style={{
                background: "rgba(201, 168, 76, 0.05)",
                border: "1px solid rgba(201, 168, 76, 0.2)",
                borderRadius: "0.75rem",
                padding: "1.25rem",
                marginBottom: "1rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.6875rem",
                  color: "#C9A84C",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  margin: "0 0 0.5rem",
                }}
              >
                {t("accountHolder")}
              </p>
              <p
                style={{
                  fontSize: "0.9375rem",
                  color: "#F5F0E8",
                  fontWeight: 600,
                  margin: "0 0 0.75rem",
                }}
              >
                {t("holder")}
              </p>
              <p
                style={{
                  fontSize: "0.6875rem",
                  color: "#C9A84C",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  margin: "0 0 0.5rem",
                }}
              >
                IBAN
              </p>
              <p
                style={{
                  fontSize: "1.0625rem",
                  color: "#F5F0E8",
                  fontWeight: 700,
                  fontFamily: '"Outfit", sans-serif',
                  letterSpacing: "0.06em",
                  margin: "0 0 0.25rem",
                }}
              >
                {t("iban")}
              </p>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "#B0AAA2",
                  margin: 0,
                }}
              >
                {t("bank")}
              </p>
            </div>
            <button
              onClick={copyIban}
              style={{
                background: "rgba(201, 168, 76, 0.1)",
                border: "1px solid rgba(201, 168, 76, 0.2)",
                color: "#C9A84C",
                padding: "0.5rem 1.25rem",
                borderRadius: "100px",
                fontSize: "0.75rem",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: '"Outfit", sans-serif',
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "all 0.3s ease",
              }}
            >
              {copied ? (
                <>
                  <Check size={14} />
                  {t("copied")}
                </>
              ) : (
                <>
                  <Copy size={14} />
                  {t("copyIban")}
                </>
              )}
            </button>
          </div>
        )}

        {activeTab === "sepa" && (
          <form
            className="flex flex-col"
            style={{ gap: "0.875rem" }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "0.875rem" }}>
              <div>
                <label
                  style={{
                    fontSize: "0.75rem",
                    color: "#B0AAA2",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "0.25rem",
                    display: "block",
                  }}
                >
                  {t("accountHolder")}
                </label>
                <input
                  type="text"
                  placeholder={t("accountHolder")}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "0.375rem",
                    color: "#F5F0E8",
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: "0.9375rem",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    fontSize: "0.75rem",
                    color: "#B0AAA2",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "0.25rem",
                    display: "block",
                  }}
                >
                  {t("yourIban")}
                </label>
                <input
                  type="text"
                  placeholder="DE00 0000 0000 0000 0000 00"
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "0.375rem",
                    color: "#F5F0E8",
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: "0.9375rem",
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "0.875rem" }}>
              <div>
                <label
                  style={{
                    fontSize: "0.75rem",
                    color: "#B0AAA2",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "0.25rem",
                    display: "block",
                  }}
                >
                  {t("amount")}
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="25.00"
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "0.375rem",
                    color: "#F5F0E8",
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: "0.9375rem",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    fontSize: "0.75rem",
                    color: "#B0AAA2",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "0.25rem",
                    display: "block",
                  }}
                >
                  {t("frequency")}
                </label>
                <select
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "0.375rem",
                    color: "#F5F0E8",
                    fontFamily: '"Outfit", sans-serif',
                    fontSize: "0.9375rem",
                    appearance: "none",
                  }}
                >
                  <option value="monthly">{t("monthly")}</option>
                  <option value="quarterly">{t("quarterly")}</option>
                  <option value="yearly">{t("yearly")}</option>
                  <option value="one-time">{t("oneTime")}</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              style={{
                background: "#C9A84C",
                color: "#080808",
                border: "none",
                padding: "0.875rem 2rem",
                borderRadius: "0.375rem",
                fontFamily: '"Outfit", sans-serif',
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: "0.02em",
                transition: "all 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {t("authorize")}
            </button>
          </form>
        )}

        {activeTab === "card" && (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <p
              style={{
                fontSize: "0.9375rem",
                color: "#D0CBC3",
                fontWeight: 300,
                marginBottom: "1.5rem",
              }}
            >
              {t("description")}
            </p>
            <a
              href="https://gofund.me/63e6ef21"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <CreditCard size={16} />
              {t("goFundMe")}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
