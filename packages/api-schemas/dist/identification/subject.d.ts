import { z } from "zod/v4";
/**
 * The company, Product, Service, or person to identify. Send the name, a URL it owns, or an email address, plus every location and source you have; a website or profile URL usually settles the answer without any model call.
 *
 * @openapiSchema IdentificationSubject
 * @contractShape identification.subject
 * @contractRole canonical
 */
export declare const IdentificationSubjectSchema: z.ZodObject<{
    context: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    employer: z.ZodOptional<z.ZodArray<z.ZodString>>;
    expectedUpdatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    filing: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        address: z.ZodOptional<z.ZodArray<z.ZodType<{
            addressLine1?: string | null | undefined;
            addressLine2?: string | null | undefined;
            cityName?: string | null | undefined;
            postalCode?: string | null | undefined;
            sourceUrl?: string | null | undefined;
            stateAbbrev?: string | null | undefined;
        }, import("../registry/filing-address.ts").RegistryFilingAddressSchemaInput, z.core.$ZodTypeInternals<{
            addressLine1?: string | null | undefined;
            addressLine2?: string | null | undefined;
            cityName?: string | null | undefined;
            postalCode?: string | null | undefined;
            sourceUrl?: string | null | undefined;
            stateAbbrev?: string | null | undefined;
        }, import("../registry/filing-address.ts").RegistryFilingAddressSchemaInput>>>>;
        incorporatedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        nameFormer: z.ZodOptional<z.ZodArray<z.ZodString>>;
        person: z.ZodOptional<z.ZodArray<z.ZodType<{
            executiveOfficer: boolean;
            nameFirst: string;
            nameLast: string;
        }, import("../registry/filing-person.ts").RegistryFilingPersonSchemaInput, z.core.$ZodTypeInternals<{
            executiveOfficer: boolean;
            nameFirst: string;
            nameLast: string;
        }, import("../registry/filing-person.ts").RegistryFilingPersonSchemaInput>>>>;
        phone: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        uniqueId: z.ZodOptional<z.ZodArray<z.ZodObject<{
            effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            identifier: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            idType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            listingStanding: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                delisted: "delisted";
                listed: "listed";
                suspended: "suspended";
            }>, z.ZodString]> & {
                enum: {
                    delisted: "delisted";
                    listed: "listed";
                    suspended: "suspended";
                };
            }>>;
            shareClass: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            standingAsOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            venue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    kind: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>>>;
    location: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    nameFormer: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    nameLegal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    productServiceProviderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    providerId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    role: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        INVESTOR: "INVESTOR";
    }>>>;
    sourceDocumentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    sourceIdentifier: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        identifier: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        idType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        listingStanding: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            delisted: "delisted";
            listed: "listed";
            suspended: "suspended";
        }>, z.ZodString]> & {
            enum: {
                delisted: "delisted";
                listed: "listed";
                suspended: "suspended";
            };
        }>>;
        shareClass: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        standingAsOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        venue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    sourceNewsId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    sourceUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    typeRecord: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        "Business Line": "Business Line";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        Organization: "Organization";
        Product: "Product";
        Service: "Service";
    }>>>;
    url: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export interface IdentificationSubjectSchemaInput extends z.input<typeof IdentificationSubjectSchema> {
}
export type IdentificationSubject = z.infer<typeof IdentificationSubjectSchema>;
