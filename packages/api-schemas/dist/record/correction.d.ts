import { z } from "zod/v4";
declare const RecordCorrectionSchemaDefinition: z.ZodObject<{
    kind: z.ZodOptional<z.ZodEnum<{
        fixError: "fixError";
        removeNonPublicDetail: "removeNonPublicDetail";
    }>>;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    notificationEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    notPublicElsewhereConfirmed: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
type RecordCorrectionDefinition = z.infer<typeof RecordCorrectionSchemaDefinition>;
export interface RecordCorrectionSchemaInput extends z.input<typeof RecordCorrectionSchemaDefinition> {
}
/**
 * Correction a caller suggests for one company or person record; aVenture records it as a contact-form submission and investigates it before changing the record.
 *
 * @openapiSchema RecordCorrection
 * @contractShape record.correction
 * @contractRole canonical
 */
export declare const RecordCorrectionSchema: z.ZodType<RecordCorrectionDefinition, RecordCorrectionSchemaInput>;
export type RecordCorrection = z.infer<typeof RecordCorrectionSchema>;
export {};
