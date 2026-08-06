import { JsonLd } from "@/components/json-ld"
import DetailPricingListSection from "@/features/price-list/DetailPricingListSection"
import FAQSection from "@/features/price-list/FAQSection"
import PricingSection from "@/features/price-list/PriceListSection"
import StatsAndFeatures from "@/features/price-list/StatsFeatureSection"
import { Metadata } from "next"
import { seo } from "./page.seo"

export const metadata: Metadata = seo.metadata;

export default function PriceList() {
    return (
        <>
            {/* JSON LD */}
            <JsonLd schema={seo.schema} />

            {/* -- Pricing List Section -- */}
            <PricingSection />

            {/* -- Detail Pricing List Section -- */}
            <DetailPricingListSection />

            {/* -- Stats and Features Section -- */}
            <StatsAndFeatures />

            {/* -- FAQ Section-- */}
            <FAQSection />
        </>
    )
}