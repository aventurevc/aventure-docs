// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ProvisionedAllocationRefusalSchemaDefinition = z.object({
    /** What the change does to the role's provisioned queues. */
    change: z.enum(["RETIREMENT", "RESIZE"]),
    /** Every queue the role's workers poll, the ones the change keeps included; draining and stopping apply to the role as a whole. */
    queue: z.array(z.string()),
    /** The worker role, such as batch. */
    role: z.string(),
});
/**
 * A worker role whose provisioned queue allocation the refused job queue policy change would alter, with every queue its workers poll.
 *
 * @openapiSchema ProvisionedAllocationRefusal
 * @standardProblemResponse
 * @contractShape provisioned.allocation-refusal
 * @contractRole canonical
 */
export const ProvisionedAllocationRefusalSchema = ProvisionedAllocationRefusalSchemaDefinition;
