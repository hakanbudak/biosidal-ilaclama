import { MetadataRoute } from "next";
import { defaultSEO } from "@/lib/seo-config";
import { bugsData } from "@/lib/bugs-data";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = defaultSEO.siteUrl;

    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 1.0,
        },
        {
            url: `${baseUrl}/hakkimizda`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: 0.8,
        },
        {
            url: `${baseUrl}/bocekler`,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.9,
        },
        {
            url: `${baseUrl}/iletisim`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: 0.8,
        },
    ];

    const dynamicPages = bugsData.map((bug) => ({
        url: `${baseUrl}/bocekler/${bug.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    return [...staticPages, ...dynamicPages];
}
