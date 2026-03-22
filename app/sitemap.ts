import type { MetadataRoute } from "next";

const baseUrl = "https://humble-royals.org";

const pages = [
  "",
  "/about",
  "/projects",
  "/impact",
  "/future-vision",
  "/get-involved",
  "/membership",
  "/events",
  "/contact",
  "/impressum",
  "/datenschutz",
  "/agb",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];

  for (const locale of ["en", "de"]) {
    for (const page of pages) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      routes.push({
        url: `${baseUrl}${prefix}${page}`,
        lastModified: new Date(),
        changeFrequency: page === "" ? "weekly" : "monthly",
        priority: page === "" ? 1 : 0.8,
      });
    }
  }

  return routes;
}
