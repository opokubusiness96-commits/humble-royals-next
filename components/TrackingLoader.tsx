"use client";

import { useEffect } from "react";
import { hasConsent, loadGA4, loadMetaPixel } from "@/lib/tracking";

export default function TrackingLoader() {
  useEffect(() => {
    if (hasConsent()) {
      loadGA4();
      loadMetaPixel();
    }
  }, []);

  return null;
}
