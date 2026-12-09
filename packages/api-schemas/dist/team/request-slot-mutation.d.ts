import { z } from "zod/v4";
declare const TeamRequestSlotMutationSchemaDefinition: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    linkedDocumentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    position: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    required: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    slotKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slotType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        FILE: "FILE";
        URL: "URL";
    }>, z.ZodString]> & {
        enum: {
            FILE: "FILE";
            URL: "URL";
        };
    }>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        APPROVED: "APPROVED";
        OPEN: "OPEN";
        REJECTED: "REJECTED";
        SUBMITTED: "SUBMITTED";
    }>>>;
}, z.core.$strip>;
type TeamRequestSlotMutationDefinition = z.infer<typeof TeamRequestSlotMutationSchemaDefinition>;
export interface TeamRequestSlotMutationSchemaInput extends z.input<typeof TeamRequestSlotMutationSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestSlotMutation
 * @contractShape team.request-slot-mutation
 * @contractRole canonical
 */
export declare const TeamRequestSlotMutationSchema: z.ZodType<TeamRequestSlotMutationDefinition, TeamRequestSlotMutationSchemaInput>;
export type TeamRequestSlotMutation = z.infer<typeof TeamRequestSlotMutationSchema>;
export {};
