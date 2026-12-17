import { z } from "zod/v4";
/**
 * @openapiSchema IncomingUpdateInlineFile
 * @contractShape incoming.update-inline-file
 * @contractRole canonical
 */
export declare const IncomingUpdateInlineFileSchema: z.ZodObject<{
    contentBase64: z.ZodString;
    filename: z.ZodString;
    mediaType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface IncomingUpdateInlineFileSchemaInput extends z.input<typeof IncomingUpdateInlineFileSchema> {
}
export type IncomingUpdateInlineFile = z.infer<typeof IncomingUpdateInlineFileSchema>;
