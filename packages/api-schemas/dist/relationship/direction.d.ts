import { z } from "zod/v4";
/**
 * How entities relationships create interprets sourceEntityId and targetEntityId.
 *
 * @openapiSchema RelationshipDirection
 * @contractShape relationship.direction
 * @contractRole canonical
 */
export declare const RelationshipDirectionSchema: z.ZodEnum<{
    directional: "directional";
    symmetric: "symmetric";
    typeOriented: "typeOriented";
}>;
export type RelationshipDirection = z.infer<typeof RelationshipDirectionSchema>;
