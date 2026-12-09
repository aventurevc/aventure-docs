import { z } from "zod/v4";
declare const TeamRequestSlotSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    label: z.ZodString;
    linkedDocumentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    position: z.ZodInt;
    requestId: z.ZodUUID;
    required: z.ZodBoolean;
    reviewedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    reviewedByUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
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
    status: z.ZodEnum<{
        APPROVED: "APPROVED";
        OPEN: "OPEN";
        REJECTED: "REJECTED";
        SUBMITTED: "SUBMITTED";
    }>;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type TeamRequestSlotDefinition = z.infer<typeof TeamRequestSlotSchemaDefinition>;
export interface TeamRequestSlotSchemaInput extends z.input<typeof TeamRequestSlotSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestSlot
 * @contractShape team.request-slot
 * @contractRole canonical
 */
export declare const TeamRequestSlotSchema: z.ZodType<TeamRequestSlotDefinition, TeamRequestSlotSchemaInput>;
export type TeamRequestSlot = z.infer<typeof TeamRequestSlotSchema>;
export {};
