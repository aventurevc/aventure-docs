import { z } from "zod/v4";
declare const AcceleratorParticipationDetailSchemaDefinition: z.ZodObject<{
    batch: z.ZodString;
    program: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type AcceleratorParticipationDetailDefinition = z.infer<typeof AcceleratorParticipationDetailSchemaDefinition>;
export interface AcceleratorParticipationDetailSchemaInput extends z.input<typeof AcceleratorParticipationDetailSchemaDefinition> {
}
/**
 * @openapiSchema AcceleratorParticipationDetail
 * @contractShape accelerator.participation-detail
 * @contractRole canonical
 */
export declare const AcceleratorParticipationDetailSchema: z.ZodType<AcceleratorParticipationDetailDefinition, AcceleratorParticipationDetailSchemaInput>;
export type AcceleratorParticipationDetail = z.infer<typeof AcceleratorParticipationDetailSchema>;
export {};
