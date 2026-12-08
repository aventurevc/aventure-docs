import { z } from "zod/v4";
/**
 * @openapiSchema SortObject
 * @contractShape sort.object
 * @contractRole canonical
 * @ownerModule sort/object.ts
 */
export declare const SortObjectSchema: z.ZodObject<{
    empty: z.ZodOptional<z.ZodBoolean>;
    sorted: z.ZodOptional<z.ZodBoolean>;
    unsorted: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export interface SortObjectSchemaInput extends z.input<typeof SortObjectSchema> {
}
export type SortObject = z.infer<typeof SortObjectSchema>;
