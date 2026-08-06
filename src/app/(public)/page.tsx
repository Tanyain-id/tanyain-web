import { JsonLd } from "@/components/json-ld";
import CTASection from "@/features/home/components/cta-section";
import FAQSection from "@/features/home/components/faq-section";
import HeroSection from "@/features/home/components/hero-section";
import HowItWorksSection from "@/features/home/components/how-it-works-section";
import ServiceSection from "@/features/home/components/service-section";
import TestimonialsSection from "@/features/home/components/testimonials-section";
import WhyUsSection from "@/features/home/components/why-us-section";
import { Metadata } from "next";
import { seo } from "./page.seo";

export const metadata: Metadata = seo.metadata;

export default function Welcome() {

    return (
        <>
            {/* Json Ld */}
            <JsonLd schema={seo.schema} />

            {/* ── Hero ── */}
            <HeroSection />

            {/* ── Features ── */}
            <ServiceSection />

            {/* ── Why Us ── */}
            <WhyUsSection />

            {/* ── How It Works Preview ── */}
            <HowItWorksSection />

            {/* ── Testimonials ── */}
            <TestimonialsSection />

            {/* ── FAQ ── */}
            <FAQSection />

            {/* ── CTA Banner ── */}
            <CTASection />
        </>

    );
}
