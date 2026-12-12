import { z } from "zod/v4";
declare const EntityCompetitorMatchSchemaDefinition: z.ZodObject<{
    competitorProductId: z.ZodUUID;
    offeringId: z.ZodUUID;
}, z.core.$strip>;
type EntityCompetitorMatchDefinition = z.infer<typeof EntityCompetitorMatchSchemaDefinition>;
export interface EntityCompetitorMatchSchemaInput extends z.input<typeof EntityCompetitorMatchSchemaDefinition> {
}
/**
 * @openapiSchema EntityCompetitorMatch
 * @contractShape entity.competitor-match
 * @contractRole canonical
 */
export declare const EntityCompetitorMatchSchema: z.ZodType<EntityCompetitorMatchDefinition, EntityCompetitorMatchSchemaInput>;
export type EntityCompetitorMatch = z.infer<typeof EntityCompetitorMatchSchema>;
export {};
