import { JsonLd } from "@/components/json-ld";
import { Metadata } from "next";
import PageClient from "./page.client";
import { seo } from "./page.seo";

export const metadata: Metadata = seo.metadata;

export default function HowItWorks() {
    return (
        <>
            {/* JSON LD */}
            <JsonLd schema={seo.schema} />

            {/* Page Client */}
            <PageClient />
        </>
    );
}