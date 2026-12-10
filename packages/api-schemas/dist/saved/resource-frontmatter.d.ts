import { z } from "zod/v4";
declare const SavedResourceFrontmatterSchemaDefinition: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    title: z.ZodString;
}, z.core.$strip>;
type SavedResourceFrontmatterDefinition = z.infer<typeof SavedResourceFrontmatterSchemaDefinition>;
export interface SavedResourceFrontmatterSchemaInput extends z.input<typeof SavedResourceFrontmatterSchemaDefinition> {
}
/**
 * Saved resource frontmatter
 *
 * @openapiSchema SavedResourceFrontmatter
 * @contractShape saved.resource-frontmatter
 * @contractRole canonical
 */
export declare const SavedResourceFrontmatterSchema: z.ZodType<SavedResourceFrontmatterDefinition, SavedResourceFrontmatterSchemaInput>;
export type SavedResourceFrontmatter = z.infer<typeof SavedResourceFrontmatterSchema>;
export {};
