// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityComparisonSignalsSchema } from "./comparison-signals.js";
import { EntityCompetitorMatchSchema } from "./competitor-match.js";
import { EntitySchema } from "./entity.js";
const EntityCompetitorGroupSchemaDefinition = z.object({
    comparisonSignals: EntityComparisonSignalsSchema.nullish(),
    competitorProduct: z.array(EntitySchema),
    evidenceCount: z.int(),
    matchedOffering: z.array(EntitySchema),
    /** Declared product pairs, not the cross product of the two lists. Absent in compact results; empty for a company-only competitor. A standalone product is its own provider. */
    offeringMatch: z.array(EntityCompetitorMatchSchema).nullish(),
    provider: EntitySchema,
});
/**
 * Provider-rolled-up direct competitor holding provider core, comparison signals, matching rival products, and matched subject offerings.
 *
 * @openapiSchema EntityCompetitorGroup
 * @contractShape entity.competitor-group
 * @contractRole canonical
 */
export const EntityCompetitorGroupSchema = EntityCompetitorGroupSchemaDefinition;
