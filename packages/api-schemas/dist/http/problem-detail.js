// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { DomainConflictDetailsSchema } from "../domain/conflict-details.js";
import { JsonValueSchema } from "./json-value.js";
import { IdentificationCampusRefusalSchema } from "../identification/campus-refusal.js";
import { ProblemCodeSchema } from "../problem/code.js";
import { ProblemResolutionSchema } from "../problem/resolution.js";
import { ProseViolationSchema } from "../prose/violation.js";
import { ProvisionedAllocationRefusalSchema } from "../provisioned/allocation-refusal.js";
import { CurrentSlugOwnerSchema } from "../redirect/current-slug-owner.js";
import { RedirectSlugPathSchema } from "../redirect/redirect-slug-path.js";
import { ResearchAllowanceTypeSchema } from "../research/allowance-type.js";
import { SiteVerdictSchema } from "../site/verdict.js";
/**
 * RFC 9457 problem response with aVenture extensions.
 *
 * @openapiSchema ProblemDetail
 * @standardProblemResponse
 * @contractShape http.problem-detail
 * @contractRole canonical
 */
export const ProblemDetailSchema = z.object({
    /** Which allowance a BILLING_ALLOWANCE refusal exhausted. */
    allowanceType: ResearchAllowanceTypeSchema.nullish(),
    /** True when a prose write was refused by checks that run before the paid prose writer, so no draft was written or billed for it. Absent when the writer ran or the stage is unknown. */
    beforeProseWriter: z.boolean().nullish(),
    /** For a school campus lookup (NCES records), the evidence from the campus's own website that is still missing; absent for other failures. */
    campusProofRefusal: IdentificationCampusRefusalSchema.nullish(),
    circuitBreaker: z.string().nullish(),
    code: ProblemCodeSchema.nullish(),
    conflictingRecord: CurrentSlugOwnerSchema.nullish(),
    /** The caller's own queued or running research request that already covers the record on a harness-run-already-requested problem; absent when another requester or aVenture filed it, and for every other problem. */
    coveringRunId: z.uuid().nullish(),
    detail: z.string().optional(),
    /** Structured conflict details. A possible duplicate or an ambiguous lookup returns its candidate records; score and threshold rank the candidates and do not prove that the requested record is absent. */
    details: DomainConflictDetailsSchema.nullish(),
    /** Whether this classified failure can be retried. */
    disposition: z.enum(["TRANSIENT", "TERMINAL"]).nullish(),
    error: z.record(z.string(), z.string()).nullish(),
    /** On a duplicate 409, the id of the stored record the request collided with; read or update that record instead of creating it again. Absent when the conflict names no single stored record. */
    existingRecordId: z.string().nullish(),
    existingRedirect: RedirectSlugPathSchema.nullish(),
    feId: z.string().nullish(),
    /** Rejected input field. With type validation-failed, nameBrand/nameLegal/nameAlias means entity-name or identity admission refused the requested record mutation before its write transaction. Other field and type combinations make no such promise. */
    field: z.string().nullish(),
    /** Research request ids a batch filed or reused for its other records before returning this error; absent for every other error. */
    filedRunId: z.array(z.uuid()).nullish(),
    hammingDistance: z.number().int().nullish(),
    hint: z.string().nullish(),
    instance: z.string().optional(),
    /** Cap the limitType meter allows for its current period. */
    limit: z.number().int().nullish(),
    /** Which meter refused the request; names what limit/used/remaining count. */
    limitType: z
        .union([
        z.enum([
            /** Too many form submissions from this client; retry after retryAfterSeconds. */
            "FORM",
            /** The service-wide request rate is exhausted; retry after retryAfterSeconds. */
            "GLOBAL",
            /** Too many requests from this client's network; retry after retryAfterSeconds. */
            "SUBNET",
            /** Too many requests from this client's address; retry after retryAfterSeconds. */
            "IP",
            /** A request-rate limit refused the request; retry after retryAfterSeconds. */
            "UNKNOWN",
            /** Too many live web searches; retry after retryAfterSeconds. */
            "WEB_SEARCH",
            /** Too many help questions; retry after retryAfterSeconds. */
            "AGENT_HELP",
            /** Too many natural-language searches; retry after retryAfterSeconds. */
            "NATURAL_SEARCH",
            /** An included allowance is used up. It refills at resetAt; wait until then before retrying. */
            "BILLING_ALLOWANCE",
            /** The Pay as You Go Usage spend cap or prepaid credit is used up, counted in cents: stop rather than retry until the cap is raised or credit is added. */
            "BILLING_ADDITIONAL_USAGE",
        ]),
        z.string(),
    ])
        .nullish(),
    matchedBlocklistKey: z.string().nullish(),
    mediaType: z.string().nullish(),
    moderationReason: z.string().nullish(),
    /** True only when the operation owner proves that none of the requested record mutations committed. Preparation may have stored source documents or temporary assets. Absent when the mutation outcome is unknown; disposition alone makes no such promise. */
    mutationNotApplied: z.boolean().nullish(),
    /** True when a page this request reads could not be read through aVenture's page services. It says nothing about the website or whom it belongs to: use another source, or, when retryAfterSeconds is present, try the page again after it. Without it a later try is not expected to help. Absent for every other problem, including a website that itself failed. */
    pageUnread: z.boolean().nullish(),
    path: z.string().nullish(),
    properties: z.record(z.string(), JsonValueSchema).optional(),
    /** Every rejected passage of a PROSE_REJECTED write, once per problem it shows; absent for every other problem. */
    proseViolation: z.array(ProseViolationSchema).nullish(),
    /** On a refused job queue policy change, each worker role whose provisioned queues the change removes (RETIREMENT) or resizes (RESIZE) with every queue the role polls; absent for every other problem. */
    provisionedAllocationRefusal: z.array(ProvisionedAllocationRefusalSchema).nullish(),
    /** Cap minus used for the limitType meter, never negative. */
    remaining: z.number().int().nullish(),
    requiredRole: z.string().nullish(),
    /** When the limitType meter refills and the request can succeed again. */
    resetAt: z.iso.datetime({ offset: true }).nullish(),
    resolution: ProblemResolutionSchema.nullish(),
    /** Seconds to wait before the same request can succeed. A BILLING_ALLOWANCE meter resets at its resetAt time, on a UTC day or month boundary; read limitType before treating it as a burst backoff. */
    retryAfterSeconds: z.number().int().nullish(),
    /** A saved homepage observation on an exact lookup miss with no URL holder. */
    siteVerdict: SiteVerdictSchema.nullish(),
    spanId: z.string().nullish(),
    status: z.int().optional(),
    suggestion: z.string().nullish(),
    suggestions: z.record(z.string(), z.string()).nullish(),
    suspectedFragment: z.string().nullish(),
    title: z.string().optional(),
    traceId: z.string().nullish(),
    type: z.string().optional(),
    unknownParameters: z.array(z.string()).nullish(),
    /** On a task-completion 409, the ids of the completion checks that did not pass; absent for every other problem. */
    unmetGateId: z.array(z.string()).nullish(),
    /** Requests already charged against the limitType meter this period. */
    used: z.number().int().nullish(),
    validParameters: z.array(z.string()).nullish(),
    value: z.string().nullish(),
    /** Length of a rolling throttle window; absent for period meters. */
    windowSeconds: z.number().int().nullish(),
});
