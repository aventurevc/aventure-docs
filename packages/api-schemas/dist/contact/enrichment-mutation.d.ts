import { z } from "zod/v4";
declare const ContactEnrichmentMutationSchemaDefinition: z.ZodObject<{
    serverKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    useManaged: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type ContactEnrichmentMutationDefinition = z.infer<typeof ContactEnrichmentMutationSchemaDefinition>;
export interface ContactEnrichmentMutationSchemaInput extends z.input<typeof ContactEnrichmentMutationSchemaDefinition> {
}
/**
 * Optional provider choice for person contact enrichment. Omit both fields to use the caller's connected Treg or Apollo server first, then built-in Treg.
 *
 * @openapiSchema ContactEnrichmentMutation
 * @contractShape contact.enrichment-mutation
 * @contractRole canonical
 */
export declare const ContactEnrichmentMutationSchema: z.ZodType<ContactEnrichmentMutationDefinition, ContactEnrichmentMutationSchemaInput>;
export type ContactEnrichmentMutation = z.infer<typeof ContactEnrichmentMutationSchema>;
export {};
