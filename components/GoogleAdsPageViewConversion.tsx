"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleAdsPageViewConversion() {
  const pathname = usePathname();

  useEffect(() => {
    window.gtag?.("event", "ads_conversion_PAGE_VIEW_1", {});
  }, [pathname]);

  return null;
}
