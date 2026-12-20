import { z } from "zod/v4";
/**
 * MANAGED_TREG runs on aVenture's built-in Treg account; USER_TREG and USER_APOLLO run on the caller's own connected MCP server.
 *
 * @openapiSchema ContactEnrichmentSourceType
 * @contractShape contact.enrichment-source-type
 * @contractRole canonical
 */
export declare const ContactEnrichmentSourceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type ContactEnrichmentSourceType = z.infer<typeof ContactEnrichmentSourceTypeSchema>;
