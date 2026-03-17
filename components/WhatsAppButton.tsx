"use client";

import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function WhatsAppButton() {
    const whatsappUrl = `https://wa.me/${siteConfig.phoneRaw}?text=${encodeURIComponent(
        siteConfig.whatsappText
    )}`;
    const phoneUrl = `tel:${siteConfig.phoneRaw}`;

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
            {/* Phone Button */}
            <a
                href={phoneUrl}
                className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
                aria-label="Hemen Ara"
            >
                <Phone className="h-5 w-5" />
                <span className="absolute right-full mr-3 whitespace-nowrap rounded bg-slate-900 px-2 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Hemen Ara
                </span>
            </a>

            {/* WhatsApp Button */}
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
                aria-label="WhatsApp'tan Yazın"
            >
                <MessageCircle className="h-6 w-6" />
                <span className="absolute right-full mr-3 whitespace-nowrap rounded bg-[#25D366] px-2 py-1 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Bize Yazın
                </span>
            </a>
        </div>
    );
}
