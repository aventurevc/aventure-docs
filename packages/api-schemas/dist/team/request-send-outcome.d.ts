import { z } from "zod/v4";
declare const TeamRequestSendOutcomeSchemaDefinition: z.ZodObject<{
    enqueuedCount: z.ZodInt;
    launchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    requestId: z.ZodUUID;
    skippedCount: z.ZodInt;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            CLOSED: "CLOSED";
            REVOKED: "REVOKED";
        };
    };
}, z.core.$strip>;
type TeamRequestSendOutcomeDefinition = z.infer<typeof TeamRequestSendOutcomeSchemaDefinition>;
export interface TeamRequestSendOutcomeSchemaInput extends z.input<typeof TeamRequestSendOutcomeSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestSendOutcome
 * @contractShape team.request-send-outcome
 * @contractRole canonical
 */
export declare const TeamRequestSendOutcomeSchema: z.ZodType<TeamRequestSendOutcomeDefinition, TeamRequestSendOutcomeSchemaInput>;
export type TeamRequestSendOutcome = z.infer<typeof TeamRequestSendOutcomeSchema>;
export {};
