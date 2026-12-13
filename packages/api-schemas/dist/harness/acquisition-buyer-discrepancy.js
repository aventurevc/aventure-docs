// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ResearchFindingSchema } from "../research/finding.js";
const HarnessAcquisitionBuyerDiscrepancySchemaDefinition = z.object({
    /** The captured page and its exact text that name the proposed buyer, with the statement in plain words. Send only statement, sourceUrl, and quote. */
    finding: ResearchFindingSchema,
    /** The buyer the captured page states instead. */
    proposedBuyerEntityId: z.uuid(),
    /** The analyzed company's stored acquisition that names the buyer. */
    relationshipId: z.int(),
    /** The buyer the stored acquisition names today. */
    storedBuyerEntityId: z.uuid(),
});
/**
 * A stored acquisition of the analyzed company names a different buyer than a page the analysis run captured states.
 *
 * @openapiSchema HarnessAcquisitionBuyerDiscrepancy
 * @contractShape harness.acquisition-buyer-discrepancy
 * @contractRole canonical
 */
export const HarnessAcquisitionBuyerDiscrepancySchema = HarnessAcquisitionBuyerDiscrepancySchemaDefinition;
