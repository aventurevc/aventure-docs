import { z } from "zod/v4";
declare const IconSchemaDefinition: z.ZodObject<{
    mimeType: z.ZodOptional<z.ZodString>;
    sizes: z.ZodOptional<z.ZodArray<z.ZodString>>;
    src: z.ZodOptional<z.ZodString>;
    theme: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type IconDefinition = z.infer<typeof IconSchemaDefinition>;
export interface IconSchemaInput extends z.input<typeof IconSchemaDefinition> {
}
/**
 * @openapiSchema Icon
 * @contractShape icon.icon
 * @contractRole canonical
 * @ownerModule icon/icon.ts
 */
export declare const IconSchema: z.ZodType<IconDefinition, IconSchemaInput>;
export type Icon = z.infer<typeof IconSchema>;
export {};
