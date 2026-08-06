import { APP_CONFIG } from "@/config/app-config";
import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

export const metadata: SEOProps = {
    title: "Daftar Harga Layanan",
    description:
        "Lihat daftar harga layanan Tanyain untuk bimbingan skripsi, tugas kuliah, project IT, desain grafis, editing video, dan berbagai kebutuhan akademik dengan harga transparan.",

    canonical: `${APP_CONFIG.url}/daftar-harga`,
    url: `${APP_CONFIG.url}/daftar-harga`,

    image: absoluteUrl("/images/og/Daftar Harga Layanan Tanyain.png"),

    type: "website",
    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

export const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",

    "@id": absoluteUrl("/daftar-harga#pricing"),

    name: metadata.title,

    description: metadata.description,

    url: absoluteUrl("/daftar-harga"),

    about: {
        "@id": absoluteUrl("/#organization"),
    },
};

export const seo = { metadata, schema };