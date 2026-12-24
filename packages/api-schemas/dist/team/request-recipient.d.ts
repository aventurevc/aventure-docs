import { z } from "zod/v4";
declare const TeamRequestRecipientSchemaDefinition: z.ZodObject<{
    firstViewedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    hasBouncedEmail: z.ZodBoolean;
    id: z.ZodUUID;
    lastReminderSentAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    lifecycle: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        ARCHIVED: "ARCHIVED";
        CURRENT: "CURRENT";
        EXITED: "EXITED";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            ARCHIVED: "ARCHIVED";
            CURRENT: "CURRENT";
            EXITED: "EXITED";
            PROSPECTIVE: "PROSPECTIVE";
        };
    }>;
    linkId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    name: z.ZodString;
    relationshipId: z.ZodUUID;
    relationshipStage: z.ZodUnion<readonly [z.ZodEnum<{
        BOTH: "BOTH";
        CURRENT: "CURRENT";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            BOTH: "BOTH";
            CURRENT: "CURRENT";
            PROSPECTIVE: "PROSPECTIVE";
        };
    };
    relationshipType: z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        CLIENT: "CLIENT";
        INVESTOR: "INVESTOR";
        PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
        VENDOR: "VENDOR";
    }>, z.ZodString]> & {
        enum: {
            CLIENT: "CLIENT";
            INVESTOR: "INVESTOR";
            PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
            VENDOR: "VENDOR";
        };
    }>;
    reminderCount: z.ZodInt;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requestId: z.ZodUUID;
    reviewedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    revision: z.ZodInt;
    shareToken: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        APPROVED: "APPROVED";
        IN_PROGRESS: "IN_PROGRESS";
        NOT_STARTED: "NOT_STARTED";
        REVISION_REQUESTED: "REVISION_REQUESTED";
        SUBMITTED: "SUBMITTED";
    }>, z.ZodString]> & {
        enum: {
            APPROVED: "APPROVED";
            IN_PROGRESS: "IN_PROGRESS";
            NOT_STARTED: "NOT_STARTED";
            REVISION_REQUESTED: "REVISION_REQUESTED";
            SUBMITTED: "SUBMITTED";
        };
    };
    submittedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    targetType: z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            PERSON: "PERSON";
        };
    };
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRequestRecipientDefinition = z.infer<typeof TeamRequestRecipientSchemaDefinition>;
export interface TeamRequestRecipientSchemaInput extends z.input<typeof TeamRequestRecipientSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestRecipient
 * @contractShape team.request-recipient
 * @contractRole canonical
 */
export declare const TeamRequestRecipientSchema: z.ZodType<TeamRequestRecipientDefinition, TeamRequestRecipientSchemaInput>;
export type TeamRequestRecipient = z.infer<typeof TeamRequestRecipientSchema>;
export {};
