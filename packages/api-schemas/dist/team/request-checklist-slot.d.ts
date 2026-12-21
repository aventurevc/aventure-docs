import { z } from "zod/v4";
declare const TeamRequestChecklistSlotSchemaDefinition: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    label: z.ZodString;
    position: z.ZodInt;
    required: z.ZodBoolean;
    slotKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slotType: z.ZodUnion<readonly [z.ZodEnum<{
        FILE: "FILE";
        URL: "URL";
    }>, z.ZodString]> & {
        enum: {
            FILE: "FILE";
            URL: "URL";
        };
    };
}, z.core.$strip>;
type TeamRequestChecklistSlotDefinition = z.infer<typeof TeamRequestChecklistSlotSchemaDefinition>;
export interface TeamRequestChecklistSlotSchemaInput extends z.input<typeof TeamRequestChecklistSlotSchemaDefinition> {
}
/**
 * Checklist slot without internal document or review details.
 *
 * @openapiSchema TeamRequestChecklistSlot
 * @contractShape team.request-checklist-slot
 * @contractRole canonical
 */
export declare const TeamRequestChecklistSlotSchema: z.ZodType<TeamRequestChecklistSlotDefinition, TeamRequestChecklistSlotSchemaInput>;
export type TeamRequestChecklistSlot = z.infer<typeof TeamRequestChecklistSlotSchema>;
/**
 * @deprecated Use TeamRequestChecklistSlotSchema instead.
 * @openapiSchema TeamRequestChecklistSlot
 * @contractShape team.request-checklist-slot
 * @contractRole projection
 */
export { TeamRequestChecklistSlotSchema as PortfolioUpdateSlotSchema, type TeamRequestChecklistSlot as PortfolioUpdateSlot, type TeamRequestChecklistSlotSchemaInput as PortfolioUpdateSlotSchemaInput, };
