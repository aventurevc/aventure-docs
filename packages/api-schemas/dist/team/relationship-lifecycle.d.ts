import { z } from "zod/v4";
/**
 * Lifecycle state of one workspace relationship.
 *
 * @openapiSchema TeamRelationshipLifecycle
 * @contractShape team.relationship-lifecycle
 * @contractRole canonical
 */
export declare const TeamRelationshipLifecycleSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
};
export type TeamRelationshipLifecycle = z.infer<typeof TeamRelationshipLifecycleSchema>;
