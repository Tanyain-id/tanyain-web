import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

export const metadata: SEOProps = {
    title: "Gabung dengan Kami | Tanyain",
    description:
        "Bergabunglah bersama Tanyain dan jadilah bagian dari tim yang membantu mahasiswa Indonesia melalui layanan bimbingan akademik, project IT, desain grafis, dan editing video.",

    canonical: absoluteUrl("/tentang-kami/gabung"),

    url: absoluteUrl("/tentang-kami/gabung"),

    image: absoluteUrl("/images/og/Gabung Dengan Tanyain.png"),

    type: "website",

    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

export const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "WebPage",

    "@id": absoluteUrl("/tentang-kami/gabung#join"),

    name: metadata.title,

    description: metadata.description,

    url: absoluteUrl("/tentang-kami/gabung"),

    about: {
        "@id": absoluteUrl("/#organization"),
    },
};

export const seo = { metadata, schema };