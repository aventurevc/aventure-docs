import { z } from "zod/v4";
declare const ContactEnrichmentSourceSchemaDefinition: z.ZodObject<{
    displayName: z.ZodString;
    preset: z.ZodUnion<readonly [z.ZodEnum<{
        APOLLO: "APOLLO";
        TREG: "TREG";
    }>, z.ZodString]> & {
        enum: {
            APOLLO: "APOLLO";
            TREG: "TREG";
        };
    };
    ready: z.ZodBoolean;
    serverKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sourceType: z.ZodUnion<readonly [z.ZodEnum<{
        MANAGED_TREG: "MANAGED_TREG";
        USER_APOLLO: "USER_APOLLO";
        USER_TREG: "USER_TREG";
    }>, z.ZodString]> & {
        enum: {
            MANAGED_TREG: "MANAGED_TREG";
            USER_APOLLO: "USER_APOLLO";
            USER_TREG: "USER_TREG";
        };
    };
}, z.core.$strip>;
type ContactEnrichmentSourceDefinition = z.infer<typeof ContactEnrichmentSourceSchemaDefinition>;
export interface ContactEnrichmentSourceSchemaInput extends z.input<typeof ContactEnrichmentSourceSchemaDefinition> {
}
/**
 * One built-in or user-connected provider for person contact enrichment.
 *
 * @openapiSchema ContactEnrichmentSource
 * @contractShape contact.enrichment-source
 * @contractRole canonical
 */
export declare const ContactEnrichmentSourceSchema: z.ZodType<ContactEnrichmentSourceDefinition, ContactEnrichmentSourceSchemaInput>;
export type ContactEnrichmentSource = z.infer<typeof ContactEnrichmentSourceSchema>;
export {};
