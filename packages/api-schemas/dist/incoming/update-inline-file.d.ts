import { z } from "zod/v4";
declare const IncomingUpdateInlineFileSchemaDefinition: z.ZodObject<{
    contentBase64: z.ZodString;
    filename: z.ZodString;
    mediaType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type IncomingUpdateInlineFileDefinition = z.infer<typeof IncomingUpdateInlineFileSchemaDefinition>;
export interface IncomingUpdateInlineFileSchemaInput extends z.input<typeof IncomingUpdateInlineFileSchemaDefinition> {
}
/**
 * @openapiSchema IncomingUpdateInlineFile
 * @contractShape incoming.update-inline-file
 * @contractRole canonical
 */
export declare const IncomingUpdateInlineFileSchema: z.ZodType<IncomingUpdateInlineFileDefinition, IncomingUpdateInlineFileSchemaInput>;
export type IncomingUpdateInlineFile = z.infer<typeof IncomingUpdateInlineFileSchema>;
export {};
