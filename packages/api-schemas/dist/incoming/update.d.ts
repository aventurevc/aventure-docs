import { z } from "zod/v4";
declare const IncomingUpdateSchemaDefinition: z.ZodObject<{
    companyName: z.ZodString;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    recipientId: z.ZodUUID;
    requesterLogoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requesterName: z.ZodString;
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
    updateId: z.ZodUUID;
}, z.core.$strip>;
type IncomingUpdateDefinition = z.infer<typeof IncomingUpdateSchemaDefinition>;
export interface IncomingUpdateSchemaInput extends z.input<typeof IncomingUpdateSchemaDefinition> {
}
/**
 * @openapiSchema IncomingUpdate
 * @endpoint GET /v1/incoming-updates
 * @contractShape incoming.update
 * @contractRole canonical
 */
export declare const IncomingUpdateSchema: z.ZodType<IncomingUpdateDefinition, IncomingUpdateSchemaInput>;
export type IncomingUpdate = z.infer<typeof IncomingUpdateSchema>;
export {};
//# sourceMappingURL=update.d.ts.map