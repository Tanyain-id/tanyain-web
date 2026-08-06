import { SchemaBase } from "@/types/schema-base";
import Script from "next/script";

export function JsonLd({ schema }: { schema: SchemaBase | Record<string, any> }) {
    return (
        <Script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema),
            }}
        />
    );
}