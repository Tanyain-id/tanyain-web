import { JsonLd } from "@/components/json-ld";
import ContactChannels from "@/features/about-us/contact/ContactChanels";
import FAQSection from "@/features/about-us/contact/FAQSection";
import HeroSection from "@/features/about-us/contact/HeroSection";
import { Metadata } from "next";
import { seo } from "./page.seo";

export const metadata: Metadata = seo.metadata;

export default function Contact() {
    return (
        <>
            {/* JSON Ld */}
            <JsonLd schema={seo.schema} />

            {/* Hero */}
            <HeroSection />

            {/* Contact Channels */}
            <ContactChannels />

            {/* Form + FAQ */}
            <FAQSection />
        </>
    );
}