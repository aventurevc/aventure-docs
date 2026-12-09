import { z } from "zod/v4";
declare const TeamRequestMutationSchemaDefinition: z.ZodObject<{
    allowedExtension: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expectedUpdatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxFileBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    maxSubmissions: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    overdueReminderIntervalDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    reminderOffsetDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    requiresEmailOtp: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            CLOSED: "CLOSED";
            REVOKED: "REVOKED";
        };
    }>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRequestMutationDefinition = z.infer<typeof TeamRequestMutationSchemaDefinition>;
export interface TeamRequestMutationSchemaInput extends z.input<typeof TeamRequestMutationSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestMutation
 * @contractShape team.request-mutation
 * @contractRole canonical
 */
export declare const TeamRequestMutationSchema: z.ZodType<TeamRequestMutationDefinition, TeamRequestMutationSchemaInput>;
export type TeamRequestMutation = z.infer<typeof TeamRequestMutationSchema>;
export {};
