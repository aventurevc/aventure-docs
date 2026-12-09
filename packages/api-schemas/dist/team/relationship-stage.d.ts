import { z } from "zod/v4";
/**
 * Relationship stage of a team with its primary workspace relationships.
 *
 * @openapiSchema TeamRelationshipStage
 * @contractShape team.relationship-stage
 * @contractRole canonical
 */
export declare const TeamRelationshipStageSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type TeamRelationshipStage = z.infer<typeof TeamRelationshipStageSchema>;
