// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EnrichmentRefusalTypeSchema } from "./refusal-type.js";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
import { HarnessRunSchema } from "../harness/run.js";
const EnrichmentSchemaDefinition = z.object({
    /** The record's display name: the company, product, service or fund name, or the person's full name; absent when the record was not found */
    name: z.string().nullish(),
    /** The requested entity or person */
    record: EntityPersonOwnerSchema,
    /** Why no run was filed; absent when run is set */
    refusal: EnrichmentRefusalTypeSchema.nullish(),
    /** The queued or reused run; absent when refusal is set */
    run: HarnessRunSchema.nullish(),
});
/**
 * One requested record's batch enrichment outcome: the filed run or the refusal
 *
 * @openapiSchema Enrichment
 * @contractShape enrichment.enrichment
 * @contractRole canonical
 */
export const EnrichmentSchema = EnrichmentSchemaDefinition;
