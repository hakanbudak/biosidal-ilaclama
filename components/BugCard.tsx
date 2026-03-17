"use client";

import Image from "next/image";
import Link from "next/link";
import { Bug as BugType } from "@/lib/bugs-data";
import { motion } from "framer-motion";
import { ShieldAlert, Info } from "lucide-react";

interface BugCardProps {
    bug: BugType;
    delay?: number;
}

export default function BugCard({ bug, delay = 0 }: BugCardProps) {
    const getDangerColor = (level: "low" | "medium" | "high") => {
        switch (level) {
            case "high":
                return "bg-red-100 text-red-700 border-red-200";
            case "medium":
                return "bg-orange-100 text-orange-700 border-orange-200";
            case "low":
                return "bg-yellow-100 text-yellow-700 border-yellow-200";
            default:
                return "bg-slate-100 text-slate-700 border-slate-200";
        }
    };

    const getDangerLabel = (level: "low" | "medium" | "high") => {
        switch (level) {
            case "high":
                return "Yüksek Tehlike";
            case "medium":
                return "Orta Tehlike";
            case "low":
                return "Düşük Tehlike";
            default:
                return "Bilinmiyor";
        }
    };

    // Basic image mapping since we don't have dynamic images yet
    const getBugImage = (slug: string) => {
        const images: Record<string, string> = {
            "hamambocegi": "https://images.pexels.com/photos/11032990/pexels-photo-11032990.jpeg?auto=compress&cs=tinysrgb&w=800",
            "karinca": "https://images.pexels.com/photos/1104974/pexels-photo-1104974.jpeg?auto=compress&cs=tinysrgb&w=800",
            "fare-sican": "https://images.pexels.com/photos/14399486/pexels-photo-14399486.jpeg?auto=compress&cs=tinysrgb&w=800",
            "sivrisinek": "https://images.pexels.com/photos/12972048/pexels-photo-12972048.jpeg?auto=compress&cs=tinysrgb&w=800",
            "karasinek": "https://images.pexels.com/photos/6171297/pexels-photo-6171297.jpeg?auto=compress&cs=tinysrgb&w=800",
            "pire": "https://images.pexels.com/photos/12953356/pexels-photo-12953356.jpeg?auto=compress&cs=tinysrgb&w=800",
            "kene": "https://images.pexels.com/photos/35062495/pexels-photo-35062495.jpeg?auto=compress&cs=tinysrgb&w=800",
            "tahtakurusu": "https://images.pexels.com/photos/8293670/pexels-photo-8293670.jpeg?auto=compress&cs=tinysrgb&w=800",
            "ari-esekarisi": "https://images.pexels.com/photos/1685636/pexels-photo-1685636.jpeg?auto=compress&cs=tinysrgb&w=800",
            "guve": "https://images.pexels.com/photos/1502481/pexels-photo-1502481.jpeg?auto=compress&cs=tinysrgb&w=800",
        };
        return images[slug] || "https://images.pexels.com/photos/19789837/pexels-photo-19789837.jpeg?auto=compress&cs=tinysrgb&w=800";
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -5 }}
            className="group flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden h-full"
        >
            {/* Image Area */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <Image
                    src={getBugImage(bug.slug)}
                    alt={bug.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-semibold backdrop-blur-md bg-white/90 shadow-sm ${getDangerColor(bug.danger)}`}>
                        {bug.danger === "high" && <ShieldAlert className="w-3 h-3" />}
                        {getDangerLabel(bug.danger)}
                    </span>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex flex-col flex-grow p-5 lg:p-6">
                <div className="mb-2">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {bug.name}
                    </h3>
                    <p className="text-sm font-medium italic text-slate-500">
                        {bug.scientificName}
                    </p>
                </div>

                <p className="text-slate-600 font-medium mb-6 line-clamp-3 text-sm leading-relaxed">
                    {bug.description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100">
                    <a
                        href={`/bocekler/${bug.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-50 px-4 py-2.5 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-white"
                    >
                        Detaylı İncele ve Yöntemleri Gör
                        <Info className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
