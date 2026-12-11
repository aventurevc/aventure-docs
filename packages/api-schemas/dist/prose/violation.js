// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ProseProblemSchema } from "./problem.js";
const ProseViolationSchemaDefinition = z.object({
    /** The offending claim, brief statement, or excerpt that triggered this violation when applicable. */
    claim: z.string().nullish(),
    /** Which request field, brief slot, or target holds this defect when pinpointable (for example, writerBrief.metaAnalysis.answer, positioning[CATEGORY], or text). */
    field: z.string().nullish(),
    /** Concrete repair action or supported replacement wording to resolve this violation. */
    fix: z.string().nullish(),
    /** Whether proseOverrideReason can accept this problem; ProblemDetail.hint says when an override is allowed. */
    overridable: z.boolean(),
    /** The rejected sentence or paragraph, the whole text for a global text-contract violation, the source URL for a legal-page source, or empty when the refused writer draft as a whole is at fault (reason says why; the draft is not repeated). */
    passage: z.string(),
    /** The problem this passage shows. */
    problem: ProseProblemSchema,
    /** Why the passage was rejected and how to fix it. */
    reason: z.string(),
    /** Present only on a writerBrief grounding refusal with unsupportedSpan: the passage without those clauses, which its cited quotes support. Absent when that remaining wording is still refused. */
    supportedWording: z.string().nullish(),
    /** Present only on a writerBrief grounding refusal of a statement with several clauses: the clauses its cited quotes do not support. Absent when every clause or none is refused. */
    unsupportedSpan: z.array(z.string()).nullish(),
});
/**
 * One rejected passage and one problem it shows; a passage with several problems appears once per problem.
 *
 * @openapiSchema ProseViolation
 * @standardProblemResponse
 * @contractShape prose.violation
 * @contractRole canonical
 */
export const ProseViolationSchema = ProseViolationSchemaDefinition;
