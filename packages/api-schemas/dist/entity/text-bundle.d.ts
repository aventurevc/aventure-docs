import { z } from "zod/v4";
declare const EntityTextBundleSchemaDefinition: z.ZodObject<{
    expanded: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    generatedDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    short: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type EntityTextBundleDefinition = z.infer<typeof EntityTextBundleSchemaDefinition>;
export interface EntityTextBundleSchemaInput extends z.input<typeof EntityTextBundleSchemaDefinition> {
}
/**
 * Grouped entity/person text content
 *
 * @openapiSchema EntityTextBundle
 * @contractShape entity.text-bundle
 * @contractRole canonical
 */
export declare const EntityTextBundleSchema: z.ZodType<EntityTextBundleDefinition, EntityTextBundleSchemaInput>;
export type EntityTextBundle = z.infer<typeof EntityTextBundleSchema>;
export {};
