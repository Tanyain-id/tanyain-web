import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";
import { SEOProps } from "@/types/seo-props";

const metadata: SEOProps = {
    title: "Kontak Kami",
    description:
        "Hubungi tim Tanyain untuk konsultasi, pemesanan layanan, maupun pertanyaan seputar bimbingan skripsi, tesis, tugas kuliah, project IT, desain grafis, dan editing video.",

    canonical: absoluteUrl("/tentang-kami/kontak"),

    url: absoluteUrl("/tentang-kami/kontak"),

    image: absoluteUrl("/images/og/Kontak Tanyain.png"),

    type: "website",

    robots: "index,follow",

    creator: "@tanyain",

    appleMobileWebAppTitle: "Tanyain",
};

const schema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "ContactPage",

    "@id": absoluteUrl("/tentang-kami/kontak#contact"),

    name: metadata.title,

    description: metadata.description,

    url: absoluteUrl("/tentang-kami/kontak"),

    about: {
        "@id": absoluteUrl("/#organization"),
    },
};

export const seo = { metadata, schema };