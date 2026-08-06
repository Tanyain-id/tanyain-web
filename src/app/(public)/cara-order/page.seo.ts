import { APP_CONFIG } from "@/config/app-config";
import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

export const metadata: SEOProps = {
    title: "Daftar Harga Layanan",
    description:
        "Lihat daftar harga layanan Tanyain untuk bimbingan skripsi, tugas kuliah, project IT, desain grafis, editing video, dan berbagai kebutuhan akademik dengan harga transparan.",

    canonical: `${APP_CONFIG.url}/cara-order`,
    url: `${APP_CONFIG.url}/cara-order`,

    image: absoluteUrl("/images/og/Cara Order Layanan Tanyain.png"),

    type: "website",
    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

export const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "HowTo",

    "@id": absoluteUrl("/cara-order#howto"),

    name: metadata.title,

    description: metadata.description,

    url: absoluteUrl("/cara-order"),

    publisher: {
        "@id": absoluteUrl("/#organization"),
    },
};

export const seo = { metadata, schema };