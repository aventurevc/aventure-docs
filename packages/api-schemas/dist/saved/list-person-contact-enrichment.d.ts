import { z } from "zod/v4";
declare const SavedListPersonContactEnrichmentSchemaDefinition: z.ZodObject<{
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    emailPermit: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    emailStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    outcome: z.ZodUnion<readonly [z.ZodEnum<{
        MATCHED: "MATCHED";
        NO_MATCH: "NO_MATCH";
        UNAVAILABLE: "UNAVAILABLE";
    }>, z.ZodString]> & {
        enum: {
            MATCHED: "MATCHED";
            NO_MATCH: "NO_MATCH";
            UNAVAILABLE: "UNAVAILABLE";
        };
    };
    personId: z.ZodUUID;
    phone: z.ZodArray<z.ZodType<{
        dncStatus?: string | null | undefined;
        number: string;
    }, import("../contact/enrichment-phone.ts").ContactEnrichmentPhoneSchemaInput, z.core.$ZodTypeInternals<{
        dncStatus?: string | null | undefined;
        number: string;
    }, import("../contact/enrichment-phone.ts").ContactEnrichmentPhoneSchemaInput>>>;
}, z.core.$strip>;
type SavedListPersonContactEnrichmentDefinition = z.infer<typeof SavedListPersonContactEnrichmentSchemaDefinition>;
export interface SavedListPersonContactEnrichmentSchemaInput extends z.input<typeof SavedListPersonContactEnrichmentSchemaDefinition> {
}
/**
 * Contact enrichment outcome for one person in a saved list.
 *
 * @openapiSchema SavedListPersonContactEnrichment
 * @contractShape saved.list-person-contact-enrichment
 * @contractRole canonical
 */
export declare const SavedListPersonContactEnrichmentSchema: z.ZodType<SavedListPersonContactEnrichmentDefinition, SavedListPersonContactEnrichmentSchemaInput>;
export type SavedListPersonContactEnrichment = z.infer<typeof SavedListPersonContactEnrichmentSchema>;
export {};
