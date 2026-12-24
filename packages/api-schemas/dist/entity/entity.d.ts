import { z } from "zod/v4";
/**
 * Core fields of an entity: identity, names, status, image, and source details. An entity is our umbrella record for organizations such as companies, funds, investment firms and investors, accelerators, nonprofits, and government agencies, plus products and services connected to those organizations. Nested as .core inside EntityList for default list reads and EntityDetail for detail reads.
 *
 * @openapiSchema Entity
 * @contractShape entity.entity
 * @contractRole canonical
 */
export declare const EntitySchema: z.ZodObject<{
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    id: z.ZodUUID;
    image: z.ZodObject<{
        hasOwnLogo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        isMonogram: z.ZodBoolean;
        logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoSquareHash: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoSquareVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        logoVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
    }, z.core.$strip>;
    lastModifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    nameAlias: z.ZodArray<z.ZodObject<{
        displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        name: z.ZodString;
        type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            abbreviation: "abbreviation";
            alternativeDba: "alternativeDba";
            formerName: "formerName";
            productBrand: "productBrand";
            registeredOtherName: "registeredOtherName";
            relatedLegal: "relatedLegal";
        }>, z.ZodString]> & {
            enum: {
                abbreviation: "abbreviation";
                alternativeDba: "alternativeDba";
                formerName: "formerName";
                productBrand: "productBrand";
                registeredOtherName: "registeredOtherName";
                relatedLegal: "relatedLegal";
            };
        }>>;
    }, z.core.$strip>>;
    nameBrand: z.ZodString;
    nameLegal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    operatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sitemap: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
        hasAnalysis: z.ZodBoolean;
        hasEmployees: z.ZodBoolean;
        hasFundraising: z.ZodBoolean;
        hasNews: z.ZodBoolean;
        productServiceSlug: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>>;
    slug: z.ZodString;
    typeRecord: z.ZodEnum<{
        "Business Line": "Business Line";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        Organization: "Organization";
        Product: "Product";
        Service: "Service";
    }>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
export interface EntitySchemaInput extends z.input<typeof EntitySchema> {
}
export type Entity = z.infer<typeof EntitySchema>;
