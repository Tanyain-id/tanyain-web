export interface SchemaBase {
    "@context": "https://schema.org";
    "@type": string;
    "@id"?: string;
    "name": string,
    "description": string,
    "url": string,
}
