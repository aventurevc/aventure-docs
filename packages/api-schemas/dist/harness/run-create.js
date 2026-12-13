// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EnrichmentModeSchema } from "../enrichment/mode.js";
import { HarnessTaskInputBindingSchema } from "./task-input-binding.js";
import { ResearchFindingSchema } from "../research/finding.js";
import { ResearchRunSearchContextSchema } from "../research/run-search-context.js";
const HarnessRunCreateSchemaDefinition = z.object({
    /** The signed-in filer's opt-in, at original filing only, to repair a wrong buyer on one acquisition of the analyzed company, verified from a party page; refused for now */
    allowVerifiedRepair: z.boolean().nullish(),
    /** Facts you read verbatim on an external source page for an entity, each citing the page and exact text. Omit taskPresetKey to default to apply-cited-findings, or send a preset from GET /v1/research/runs/presets; the run checks each quote against its page and writes only confirmed facts. For a detail from an indexed news article or an unread page, send userPrompt. */
    finding: z.array(ResearchFindingSchema).nullish(),
    /** How broadly the run researches the subject; omit it for COMPREHENSIVE */
    mode: EnrichmentModeSchema.optional(),
    /** Model id the run uses; omit it to use the default model */
    model: z.string().nullish(),
    /** Name of the subject at url, such as Clarity Health; the run verifies it and uses it to pick the right subject when the site names several */
    name: z.string().max(200).nullish(),
    searchContext: ResearchRunSearchContextSchema.nullish(),
    /** Evidence pages for a report question; never subject identities. */
    sourceUrl: z.array(z.string()).max(20).optional(),
    /** Requester values keyed by the selected task's input definitions. ENTITY binds from url and a supplied entityId must match it; a task declaring several ENTITY inputs binds one from url and takes each other as the keyed entityId of an existing record (404 when none exists). TEXT requires explicit text; a missing required or ambiguous supplied value is rejected before enqueue; omitted optional inputs stay unbound. Never infer values from userPrompt. */
    taskInput: z.array(HarnessTaskInputBindingSchema).optional(),
    /** Research presets that focus the run, listed by GET /v1/research/runs/presets; omit them for a full run */
    taskPresetKey: z.array(z.string()).nullish(),
    /** Official website or profile URL of the company, Product, Service, or person to research; omit only for a selected report task */
    url: z.string().optional(),
    /** The question a report task must answer, or steering instructions for enrichment */
    userPrompt: z.string().nullish(),
});
/**
 * Request one research run
 *
 * @openapiSchema HarnessRunCreate
 * @contractShape harness.run-create
 * @contractRole canonical
 */
export const HarnessRunCreateSchema = HarnessRunCreateSchemaDefinition;
