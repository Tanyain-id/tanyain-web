import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

export const metadata: SEOProps = {
    title: "Tentang Kami",
    description:
        "Kenali Tanyain, platform yang membantu mahasiswa Indonesia dalam bimbingan skripsi, tesis, tugas kuliah, project IT, desain grafis, editing video, dan berbagai kebutuhan akademik lainnya.",

    canonical: absoluteUrl("/tentang-kami"),

    url: absoluteUrl("/tentang-kami"),

    image: absoluteUrl("/images/og/Tentang Tanyain.png"),

    type: "website",

    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

export const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "AboutPage",

    "@id": absoluteUrl("/tentang-kami#about"),

    name: metadata.title,

    description: metadata.description,

    url: absoluteUrl("/tentang-kami"),

    about: {
        "@id": absoluteUrl("/#organization"),
    },
};

export const seo = { metadata, schema };