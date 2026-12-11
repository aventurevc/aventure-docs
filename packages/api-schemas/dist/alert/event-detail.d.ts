import { z } from "zod/v4";
declare const AlertEventDetailSchemaDefinition: z.ZodObject<{
    entityName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entitySlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    headline: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sourceTable: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    summary: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type AlertEventDetailDefinition = z.infer<typeof AlertEventDetailSchemaDefinition>;
export interface AlertEventDetailSchemaInput extends z.input<typeof AlertEventDetailSchemaDefinition> {
}
/**
 * Typed summary fields describing the underlying entity, news article, funding round, or social post that triggered an alert event.
 *
 * @openapiSchema AlertEventDetail
 * @contractShape alert.event-detail
 * @contractRole canonical
 */
export declare const AlertEventDetailSchema: z.ZodType<AlertEventDetailDefinition, AlertEventDetailSchemaInput>;
export type AlertEventDetail = z.infer<typeof AlertEventDetailSchema>;
export {};
