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
    window.gtag?.("event", "conversion", {
      send_to: "AW-17944460289/M25_CJmKxN0cEIH4yuxC",
    });
  }, [pathname]);

  return null;
}
