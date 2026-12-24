import { z } from "zod/v4";
declare const TeamTaskAssignSchemaDefinition: z.ZodObject<{
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    recipient: z.ZodOptional<z.ZodObject<{
        inlineRecipient: z.ZodOptional<z.ZodArray<z.ZodType<{
            contactEmail?: string | null | undefined;
            contactName?: string | null | undefined;
            contactRoleTitle?: string | null | undefined;
            lifecycle?: string | null | undefined;
            name: string;
            personEntityId?: string | null | undefined;
            relationshipStage?: string | null | undefined;
            relationshipType?: string[] | null | undefined;
            targetType: string;
            website?: string | null | undefined;
        }, import("./request-inline-recipient.ts").TeamRequestInlineRecipientSchemaInput, z.core.$ZodTypeInternals<{
            contactEmail?: string | null | undefined;
            contactName?: string | null | undefined;
            contactRoleTitle?: string | null | undefined;
            lifecycle?: string | null | undefined;
            name: string;
            personEntityId?: string | null | undefined;
            relationshipStage?: string | null | undefined;
            relationshipType?: string[] | null | undefined;
            targetType: string;
            website?: string | null | undefined;
        }, import("./request-inline-recipient.ts").TeamRequestInlineRecipientSchemaInput>>>>;
        relationshipId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.core.$strip>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    sendEmail: z.ZodOptional<z.ZodBoolean>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamTaskAssignDefinition = z.infer<typeof TeamTaskAssignSchemaDefinition>;
export interface TeamTaskAssignSchemaInput extends z.input<typeof TeamTaskAssignSchemaDefinition> {
}
/**
 * @openapiSchema TeamTaskAssignInput
 * @contractShape team.task-assign
 * @contractRole canonical
 */
export declare const TeamTaskAssignSchema: z.ZodType<TeamTaskAssignDefinition, TeamTaskAssignSchemaInput>;
export type TeamTaskAssign = z.infer<typeof TeamTaskAssignSchema>;
export {};
