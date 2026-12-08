import { z } from "zod/v4";
declare const FederatedSearchRejectionSchemaDefinition: z.ZodObject<{
    detail: z.ZodString;
    field: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    scope: z.ZodEnum<{
        entity: "entity";
        news: "news";
        person: "person";
    }>;
}, z.core.$strip>;
type FederatedSearchRejectionDefinition = z.infer<typeof FederatedSearchRejectionSchemaDefinition>;
export interface FederatedSearchRejectionSchemaInput extends z.input<typeof FederatedSearchRejectionSchemaDefinition> {
}
/**
 * One federated scope that rejected the query instead of searching.
 *
 * @openapiSchema FederatedSearchRejection
 * @contractShape federated.search-rejection
 * @contractRole canonical
 */
export declare const FederatedSearchRejectionSchema: z.ZodType<FederatedSearchRejectionDefinition, FederatedSearchRejectionSchemaInput>;
export type FederatedSearchRejection = z.infer<typeof FederatedSearchRejectionSchema>;
export {};
