import { APP_CONFIG } from "@/config/app-config";
import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

export const metadata: SEOProps = {
    title: "Tanyain | Jasa Bimbingan Skripsi, Tesis, Jurnal, Project Kuliah & Layanan Digital",
    description:
        "Tanyain menyediakan layanan bimbingan skripsi, tesis, jurnal, project kuliah, desain grafis, editing video, hingga berbagai kebutuhan akademik dan digital dengan mentor profesional.",

    canonical: APP_CONFIG.url,
    url: APP_CONFIG.url,

    image: absoluteUrl("/images/og/Tanyain.png"),

    type: "website",
    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

export const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": absoluteUrl("/#organization"),

            name: "Tanyain",

            url: APP_CONFIG.url,

            logo: absoluteUrl("/images/logo.png"),

            image: absoluteUrl("/images/og/Tanyain.png"),

            description:
                "Platform penyedia layanan akademik dan digital, mulai dari bimbingan skripsi, tesis, jurnal, project kuliah, desain grafis, editing video, hingga konsultasi profesional.",

            sameAs: [
                "https://instagram.com/tanyain",
                "https://www.tiktok.com/@tanyain",
                "https://www.linkedin.com/company/tanyain"
            ]
        },

        {
            "@type": "WebSite",
            "@id": absoluteUrl("/#website"),

            url: APP_CONFIG.url,

            name: "Tanyain",

            description: metadata.description,

            publisher: {
                "@id": absoluteUrl("/#organization")
            },

            inLanguage: "id-ID"
        }
    ]
};

export const seo = {
    metadata,
    schema,
};