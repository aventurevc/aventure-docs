import { z } from "zod/v4";
declare const SavedListContactEnrichmentLookupSchemaDefinition: z.ZodObject<{
    person: z.ZodArray<z.ZodType<{
        email?: string | null | undefined;
        emailPermit?: string | null | undefined;
        emailStatus?: string | null | undefined;
        outcome: string;
        personId: string;
        phone: {
            dncStatus?: string | null | undefined;
            number: string;
        }[];
    }, import("./list-person-contact-enrichment.ts").SavedListPersonContactEnrichmentSchemaInput, z.core.$ZodTypeInternals<{
        email?: string | null | undefined;
        emailPermit?: string | null | undefined;
        emailStatus?: string | null | undefined;
        outcome: string;
        personId: string;
        phone: {
            dncStatus?: string | null | undefined;
            number: string;
        }[];
    }, import("./list-person-contact-enrichment.ts").SavedListPersonContactEnrichmentSchemaInput>>>;
    savedListId: z.ZodInt;
    serverKey: z.ZodString;
}, z.core.$strip>;
type SavedListContactEnrichmentLookupDefinition = z.infer<typeof SavedListContactEnrichmentLookupSchemaDefinition>;
export interface SavedListContactEnrichmentLookupSchemaInput extends z.input<typeof SavedListContactEnrichmentLookupSchemaDefinition> {
}
/**
 * Bulk contact-enrichment outcomes for one saved list via user-connected Apollo.
 *
 * @openapiSchema SavedListContactEnrichmentLookup
 * @contractShape saved.list-contact-enrichment-lookup
 * @contractRole canonical
 */
export declare const SavedListContactEnrichmentLookupSchema: z.ZodType<SavedListContactEnrichmentLookupDefinition, SavedListContactEnrichmentLookupSchemaInput>;
export type SavedListContactEnrichmentLookup = z.infer<typeof SavedListContactEnrichmentLookupSchema>;
export {};
