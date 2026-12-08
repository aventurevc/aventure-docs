import { z } from "zod/v4";
declare const AcceleratorParticipationFilterSchemaDefinition: z.ZodObject<{
    acceleratorEntityId: z.ZodUUID;
    detail: z.ZodType<{
        batch: string;
        program?: string | null | undefined;
    }, import("./participation-detail.ts").AcceleratorParticipationDetailSchemaInput, z.core.$ZodTypeInternals<{
        batch: string;
        program?: string | null | undefined;
    }, import("./participation-detail.ts").AcceleratorParticipationDetailSchemaInput>>;
}, z.core.$strip>;
type AcceleratorParticipationFilterDefinition = z.infer<typeof AcceleratorParticipationFilterSchemaDefinition>;
export interface AcceleratorParticipationFilterSchemaInput extends z.input<typeof AcceleratorParticipationFilterSchemaDefinition> {
}
/**
 * @openapiSchema AcceleratorParticipationFilter
 * @contractShape accelerator.participation-filter
 * @contractRole canonical
 */
export declare const AcceleratorParticipationFilterSchema: z.ZodType<AcceleratorParticipationFilterDefinition, AcceleratorParticipationFilterSchemaInput>;
export type AcceleratorParticipationFilter = z.infer<typeof AcceleratorParticipationFilterSchema>;
export {};
