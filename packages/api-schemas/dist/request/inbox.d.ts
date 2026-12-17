import { z } from "zod/v4";
declare const RequestInboxSchemaDefinition: z.ZodObject<{
    companyName: z.ZodString;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    mode: z.ZodUnion<readonly [z.ZodEnum<{
        OPEN_LINK: "OPEN_LINK";
        RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
    }>, z.ZodString]> & {
        enum: {
            OPEN_LINK: "OPEN_LINK";
            RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
        };
    };
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    recipientId: z.ZodUUID;
    requesterLogoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requesterName: z.ZodString;
    requestId: z.ZodUUID;
    responseUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    revision: z.ZodInt;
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
    title: z.ZodString;
}, z.core.$strip>;
type RequestInboxDefinition = z.infer<typeof RequestInboxSchemaDefinition>;
export interface RequestInboxSchemaInput extends z.input<typeof RequestInboxSchemaDefinition> {
}
/**
 * @openapiSchema RequestInbox
 * @contractShape request.inbox
 * @contractRole canonical
 */
export declare const RequestInboxSchema: z.ZodType<RequestInboxDefinition, RequestInboxSchemaInput>;
export type RequestInbox = z.infer<typeof RequestInboxSchema>;
export {};
