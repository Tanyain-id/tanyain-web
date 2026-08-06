import { APP_CONFIG } from "@/config/app-config";
import { absoluteUrl } from "@/lib/utils/absolute-path.util";
import { SchemaBase } from "@/types/schema-base";

export const organizationSchema: SchemaBase | Record<string, any> = {
    "@context": "https://schema.org",
    "@id": `${absoluteUrl("/#organization")}`,
    "@type": "Organization",

    name: "Tanyain",

    url: APP_CONFIG.url,

    logo: `${absoluteUrl(APP_CONFIG.logo)}`,

    image: `${absoluteUrl(APP_CONFIG.cover)}`,

    description: APP_CONFIG.description,

    email: APP_CONFIG.email,

    telephone: `+${APP_CONFIG.wa_number}`,

    foundingDate: APP_CONFIG.founding_date,

    sameAs: [
        APP_CONFIG.linkedin_url,
        APP_CONFIG.instagram_url,
        APP_CONFIG.tiktok_url,
        APP_CONFIG.threads_url
    ],

    knowsAbout: [
        "Thesis Supervision",
        "Academic Consulting",
        "University Assignments",
        "Research Methodology",
        "Scientific Writing",
        "Data Analysis",
        "Software Development",
        "Web Development",
        "Mobile App Development",
        "Artificial Intelligence",
        "Machine Learning",
        "Database Design",
        "Information Systems",
        "IT Project Development",
        "Programming"
    ],

    areaServed: {
        "@type": "Country",
        "name": "Indonesia"
    },

    contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${APP_CONFIG.wa_number}`,
        contactType: "customer service",
        "availableLanguage": [
            "Indonesian"
        ]
    },
};