import { z } from "zod/v4";
/**
 * A page this lookup needed and could not read. It says nothing about the subject or whom a website belongs to.
 *
 * @openapiSchema IdentificationUnreadPage
 * @contractShape identification.unread-page
 * @contractRole canonical
 */
export declare const IdentificationUnreadPageSchema: z.ZodObject<{
    detail: z.ZodString;
    retryAt: z.ZodISODateTime;
    websiteFailed: z.ZodBoolean;
}, z.core.$strip>;
export interface IdentificationUnreadPageSchemaInput extends z.input<typeof IdentificationUnreadPageSchema> {
}
export type IdentificationUnreadPage = z.infer<typeof IdentificationUnreadPageSchema>;
