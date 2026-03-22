import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/impact.html", destination: "/impact", permanent: true },
      { source: "/future-vision.html", destination: "/future-vision", permanent: true },
      { source: "/get-involved.html", destination: "/get-involved", permanent: true },
      { source: "/membership.html", destination: "/membership", permanent: true },
      { source: "/events.html", destination: "/events", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/impressum.html", destination: "/impressum", permanent: true },
      { source: "/datenschutz.html", destination: "/datenschutz", permanent: true },
      { source: "/agb.html", destination: "/agb", permanent: true },
      { source: "/de/index.html", destination: "/de", permanent: true },
      { source: "/de/about.html", destination: "/de/about", permanent: true },
      { source: "/de/projects.html", destination: "/de/projects", permanent: true },
      { source: "/de/impact.html", destination: "/de/impact", permanent: true },
      { source: "/de/future-vision.html", destination: "/de/future-vision", permanent: true },
      { source: "/de/get-involved.html", destination: "/de/get-involved", permanent: true },
      { source: "/de/membership.html", destination: "/de/membership", permanent: true },
      { source: "/de/events.html", destination: "/de/events", permanent: true },
      { source: "/de/contact.html", destination: "/de/contact", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
