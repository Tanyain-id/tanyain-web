import { JsonLd } from "@/components/json-ld";
import CompanyIntroduction from "@/features/about-us/about/company-introduction";
import CoreValues from "@/features/about-us/about/core-values";
import CTASection from "@/features/about-us/about/cta-section";
import HeroSection from "@/features/about-us/about/hero-section";
import StatsSection from "@/features/about-us/about/stats-section";
import VisionMission from "@/features/about-us/about/vission-and-mission";
import { Metadata } from "next";
import { seo } from "./page.seo";

export const metadata: Metadata = seo.metadata;

export default function Page() {
    return (
        <>
            {/* Schema ld */}
            <JsonLd schema={seo.schema} />

            {/* Hero Section */}
            <HeroSection />

            {/* Company Introduction */}
            <CompanyIntroduction />

            {/* Mission & Vision */}
            <VisionMission />

            {/* Core Values */}
            <CoreValues />

            {/* Stats */}
            <StatsSection />

            {/* CTA */}
            <CTASection />
        </>
    );
}
