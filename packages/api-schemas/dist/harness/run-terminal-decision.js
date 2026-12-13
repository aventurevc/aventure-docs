// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessRunStatusSchema } from "./run-status.js";
import { HarnessRunVerifiedRepairSchema } from "./run-verified-repair.js";
import { HarnessTaskNoWriteOutcomeSchema } from "./task-no-write-outcome.js";
/**
 * Server admission for one terminal transition
 *
 * @openapiSchema HarnessRunTerminalDecision
 * @contractShape harness.run-terminal-decision
 * @contractRole canonical
 */
export const HarnessRunTerminalDecisionSchema = z.object({
    /** Lease owner at the terminal transition */
    engineId: z.string().nullish(),
    /** Exclusive lower sequence bound of this execution, null when unverified */
    executionStartAfterSequence: z.int().nullish(),
    /** Finish time accepted by the terminal transition */
    finishedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Iteration accepted by the terminal transition */
    iteration: z.int(),
    /** Lease generation at the terminal transition */
    lockedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Server-admitted typed no-write outcome */
    noWriteOutcome: HarnessTaskNoWriteOutcomeSchema.nullish(),
    /** Requester deletion verified for this terminal completion */
    requesterRemoved: z.boolean().nullish(),
    /** Server event sequence on run reads; the event stream supplies it separately */
    sequence: z.int().nullish(),
    /** Admitted terminal status */
    status: HarnessRunStatusSchema,
    /** Accepted entity whose suppression admitted this finish */
    suppressionEntityId: z.uuid().nullish(),
    /** Canonical provenance event that admitted suppression */
    suppressionProvenanceEventId: z.number().int().nullish(),
    /** Receipt that an analysis run proved a stored fact wrong, null otherwise */
    verifiedRepair: HarnessRunVerifiedRepairSchema.nullish(),
});
