import { APP_CONFIG } from "@/config/app-config";
import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

export const metadata: SEOProps = {
    title: "Layanan",
    description:
        "Temukan berbagai layanan profesional dari Tanyain, mulai dari bimbingan skripsi, bimbingan tesis, jurnal, project kuliah, desain grafis, editing video, hingga layanan akademik dan digital lainnya.",

    canonical: `${APP_CONFIG.url}/layanan`,
    url: `${APP_CONFIG.url}/layanan`,

    image: absoluteUrl("/images/og/Layanan Tanyain.png"),

    type: "website",
    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

export const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "ItemList",

    "@id": absoluteUrl("/layanan#services"),

    name: metadata.title,

    description: metadata.description,

    url: absoluteUrl("/layanan"),

    numberOfItems: 7,

    itemListElement: [
        {
            "@type": "Service",
            position: 1,
            name: "Bimbingan Skripsi",
            url: absoluteUrl("/layanan/bimbingan-skripsi"),
        },
        {
            "@type": "Service",
            position: 2,
            name: "Bimbingan Tesis",
            url: absoluteUrl("/layanan/bimbingan-tesis"),
        },
        {
            "@type": "Service",
            position: 3,
            name: "Jurnal",
            url: absoluteUrl("/layanan/jurnal"),
        },
        {
            "@type": "Service",
            position: 4,
            name: "Project Kuliah",
            url: absoluteUrl("/layanan/project-kuliah"),
        },
        {
            "@type": "Service",
            position: 5,
            name: "Editing Video",
            url: absoluteUrl("/layanan/editing-video"),
        },
        {
            "@type": "Service",
            position: 6,
            name: "Desain Grafis",
            url: absoluteUrl("/layanan/desain"),
        },
        {
            "@type": "Service",
            position: 7,
            name: "Tugas Sekolah & Kuliah",
            url: absoluteUrl("/layanan/tugas-sekolah-kuliah"),
        },
    ],

    publisher: {
        "@id": absoluteUrl("/#organization"),
    },
};

export const seo = { metadata, schema };