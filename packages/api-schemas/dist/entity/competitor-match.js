// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityCompetitorMatchSchemaDefinition = z.object({
    /** Entity id (UUID) */
    competitorProductId: z.uuid(),
    /** Entity id (UUID) */
    offeringId: z.uuid(),
});
/**
 * @openapiSchema EntityCompetitorMatch
 * @contractShape entity.competitor-match
 * @contractRole canonical
 */
export const EntityCompetitorMatchSchema = EntityCompetitorMatchSchemaDefinition;
