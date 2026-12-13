// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessAcquisitionBuyerDiscrepancySchema } from "./acquisition-buyer-discrepancy.js";
/**
 * Receipt that the server admitted an analysis run's discrepancy: the repair task, the catalog revision that routed it, and the evidence checked.
 *
 * @openapiSchema HarnessRunVerifiedRepair
 * @contractShape harness.run-verified-repair
 * @contractRole canonical
 */
export const HarnessRunVerifiedRepairSchema = z.object({
    /** The admitted acquisition buyer discrepancy. */
    acquisitionBuyer: HarnessAcquisitionBuyerDiscrepancySchema,
    /** Catalog revision, pinned by the analysis run, that routed it. */
    catalogRevision: z.int(),
    /** The analyzed company whose stored record the repair corrects. */
    entityId: z.uuid(),
    /** Catalog task that repairs the discrepancy. */
    taskKey: z.string(),
});
