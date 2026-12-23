import { z } from "zod/v4";
/**
 * Lifecycle status of a managed portfolio company.
 *
 * @openapiSchema TeamRelationshipStatus
 * @contractShape team.relationship-status
 * @contractRole canonical
 */
export declare const TeamRelationshipStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACTIVE: "ACTIVE";
    ARCHIVED: "ARCHIVED";
    EXITED: "EXITED";
}>, z.ZodString]> & {
    enum: {
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    };
};
export type TeamRelationshipStatus = z.infer<typeof TeamRelationshipStatusSchema>;
