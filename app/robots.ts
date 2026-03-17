import { MetadataRoute } from 'next';
import { defaultSEO } from '@/lib/seo-config';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/'],
        },
        sitemap: `${defaultSEO.siteUrl}/sitemap.xml`,
    };
}
