import { z } from "zod/v4";
/**
 * Whether a workspace relationship targets an external entity or an individual person.
 *
 * @openapiSchema TeamRelationshipTargetType
 * @contractShape team.relationship-target-type
 * @contractRole canonical
 */
export declare const TeamRelationshipTargetTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ENTITY: "ENTITY";
    PERSON: "PERSON";
}>, z.ZodString]> & {
    enum: {
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    };
};
export type TeamRelationshipTargetType = z.infer<typeof TeamRelationshipTargetTypeSchema>;
