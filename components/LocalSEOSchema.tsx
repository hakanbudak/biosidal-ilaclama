import Script from "next/script";
import { siteConfig } from "@/lib/config";
import { defaultSEO } from "@/lib/seo-config";

export default function LocalSEOSchema() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: defaultSEO.siteName,
        "@id": defaultSEO.siteUrl,
        url: defaultSEO.siteUrl,
        telephone: siteConfig.phoneRaw,
        priceRange: "$$",
        address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.address,
            addressLocality: "İzmir",
            addressRegion: "İzmir",
            addressCountry: "TR",
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: 38.4192,
            longitude: 27.1287,
        },
        areaServed: ["İzmir", "Manisa", "Aydın", "Muğla"],
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "20:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Saturday"],
                opens: "09:00",
                closes: "18:00",
            },
        ],
        serviceType: "Pest Control",
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "İlaçlama Hizmetleri",
        },
    };

    return (
        <Script
            id="local-business-schema"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
