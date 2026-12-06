// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { DomainConflictDetailsSchema } from "../domain/conflict-details.js";
import { JsonValueSchema } from "./json-value.js";
import { IdentificationCampusRefusalSchema } from "../identification/campus-refusal.js";
import { ProblemResolutionSchema } from "../problem/resolution.js";
import { ProseViolationSchema } from "../prose/violation.js";
import { CurrentSlugOwnerSchema } from "../redirect/current-slug-owner.js";
import { RedirectSlugPathSchema } from "../redirect/redirect-slug-path.js";
import { ResearchAllowanceTypeSchema } from "../research/allowance-type.js";
/**
 * RFC 9457 problem response with aVenture extensions.
 *
 * @openapiSchema ProblemDetail
 * @standardProblemResponse
 * @contractShape http.problem-detail
 * @contractRole canonical
 */
export const ProblemDetailSchema = z.object({
    /** Which monthly allowance a BILLING_ALLOWANCE refusal exhausted. */
    allowanceType: ResearchAllowanceTypeSchema.nullish(),
    /** For a school campus lookup (NCES records), the evidence from the campus's own website that is still missing; absent for other failures. */
    campusProofRefusal: IdentificationCampusRefusalSchema.nullish(),
    circuitBreaker: z.string().nullish(),
    /** Secondary ProblemDetail.code for branching when HTTP status is insufficient; surface server-side codes and stop. */
    code: z
        .union([
        z.enum([
            /** The run's suppression of its accepted full-run entity is unverified. Retain the original failure outcome and terminal evidence. */
            "harness_suppression_unverified",
            /** No verified tax owner for this EIN: retain it; a retry cannot verify it. */
            "ein_tax_owner_unverified",
            /** Owner holds this type's one identifier; retain the new value for review. */
            "unique_id_owner_limit",
            /** A concurrent writer changed the planned record; nothing written, replan. */
            "unique_id_concurrent_change",
            /** An anonymous caller cannot own a lookup job. Sign in to request async. */
            "async_lookup_sign_in_required",
            /** Credential already binds its run; resend without the research claim. */
            "research_binding_conflicts_with_run",
            /** The news ingest catalog revision a scheduler pinned was discarded. The caller's run is stale: leave the article for the next run, which reads the served revision. */
            "news_catalog_revision_discarded",
            /** Missing required role: report requiredRole and stop; do not retry. */
            "not_authorized",
            /** Request was throttled. Agent action: wait at least retryAfterSeconds (or the Retry-After header), then back off exponentially on repeated 429s; with resetAt, wait until that time instead of retrying the spent monthly allowance. */
            "rateLimited",
            /** Request was throttled. Agent action: wait at least retryAfterSeconds (or the Retry-After header), then back off exponentially on repeated 429s; with resetAt, wait until that time instead of retrying the spent monthly allowance. */
            "rate_limited",
            /** Caller is authenticated but the subscription on their account does not include this operation. Agent action: surface ProblemDetail.detail explaining the subscription requirement and stop; never retry until the account changes plan. */
            "subscription_required",
            /** Caller's subscription was canceled or its first payment expired unpaid, so it no longer includes this operation. Agent action: surface ProblemDetail.detail and stop; the account must subscribe again through the resolution's Checkout endpoint. */
            "subscription_canceled",
            /** Caller's subscription has a failed or unfinished payment, so it excludes this operation. Agent action: surface ProblemDetail.detail and stop; the account must update its payment method through the resolution's Billing Portal endpoint. */
            "subscription_past_due",
            /** Caller's subscription is paused, so it does not include this operation. Agent action: surface ProblemDetail.detail and stop; the account must add a payment method through the resolution's Billing Portal endpoint, then resume with PATCH /v1/billing/subscription and paused false. */
            "subscription_paused",
            /** The caller's metered allowance for this operation is spent for the period. Agent action: stop and report ProblemDetail.allowanceType, limit, used, remaining, and resetAt (often weeks away); never retry before then, despite the 429 status. */
            "billing_allowance_exhausted",
            /** A complimentary term is set; only upgrading to a paid plan changes it. */
            "billing_complimentary_term",
            /** The receipt's AI credit window has closed; read usage again and reserve. */
            "billing_ai_charge_window_closed",
            /** The caller's monthly allowance is spent and the next Pay as You Go Usage unit would pass the monthly spend cap or the prepaid credit left. Agent action: stop and report ProblemDetail.allowanceType, limit, used, remaining, and resetAt, then follow ProblemDetail.resolution: when prepaid credit is used up, buy credit through POST /v1/billing/credit-purchases only with the user's exact quoted approval of the amount; when the monthly cap is reached, raise spendCapCents through /v1/billing/additional-usage or wait for resetAt. */
            "billing_additional_usage_cap_reached",
            /** Reviewed Pay as You Go Usage terms are stale; reread and review again. */
            "billing_additional_usage_terms_changed",
            /** The prepaid credit Checkout is paid, expired, or closed. Retire this purchase intent before explicitly starting another Checkout; ambiguous transport failures and in-progress conflicts must keep the original key. */
            "billing_credit_checkout_closed",
            /** A credit grant is still being recorded; retry after it settles. */
            "billing_credit_grant_in_flight",
            /** Checkout refused: the account already has a continuing Stripe subscription. Agent action: change its plan with POST /v1/billing/plan-changes; never retry Checkout. */
            "billing_plan_change_required",
            /** The named trial offer does not apply; retry without it, never as is. */
            "billing_checkout_offer_unavailable",
            /** A signed-out purchase named an email that already belongs to an account. Agent action: sign that account in with its email code, then subscribe signed in; never retry the signed-out purchase for that email. */
            "account_exists",
            /** Email not confirmed; confirm the Clerk email code, then retry. */
            "email_confirmation_required",
            /** Wrong confirmation code; ask again. Five wrong ones end the code. */
            "email_confirmation_code_incorrect",
            /** No live confirmation code (unsent, expired or used); request a new one. */
            "email_confirmation_code_expired",
            /** The account holds an identifier or address that confirming cannot remove; support resolves it. Do not retry. */
            "email_confirmation_account_held",
            /** Command-line sign-in is not available for this account (its email was confirmed after a clean-up). Create an API key and sign in with it. */
            "command_line_sign_in_unavailable",
            /** Record-detail reads are at capacity. Agent action: back off and retry later; this is a service capacity condition, not a caller throttle. */
            "origin_detail_capacity",
            /** A record-detail read was refused because the serving instance is restarting. Agent action: retry shortly; the retry reaches a healthy instance. */
            "origin_detail_shutdown",
            /** A read overran its time budget and was shed before answering, so the identical request can be replayed. Agent action: retry after a short backoff; the shed is expected and files no incident. */
            "query_deadline_shed",
            /** Read capacity was saturated; retry after retryAfterSeconds. */
            "primary_read_saturated",
            /** Refused before a further step began; earlier steps may have run. */
            "caller_admission_expired",
            /** Request prose looks shell-mangled around a money phrase: either shell expansion stripped a leading dollar sign ('50 million' where '$50 million' was meant) or an escape character survived into the text ('\$50 million', standalone '/$50 million'). Agent action: write '$' literally and re-send the JSON body from a file or stdin, or quote it so the shell does not expand '$'; use allowSuspectedShellStrip only when the value is intentional. */
            "suspectedShellStrip",
            /** Request prose looks shell-mangled around a money phrase: either shell expansion stripped a leading dollar sign ('50 million' where '$50 million' was meant) or an escape character survived into the text ('\$50 million', standalone '/$50 million'). Agent action: write '$' literally and re-send the JSON body from a file or stdin, or quote it so the shell does not expand '$'; use allowSuspectedShellStrip only when the value is intentional. */
            "suspected_shell_strip",
            /** Entity text or a research snippet failed its prose judge or contract. Rewrite every ProblemDetail.proseViolation passage and resend the whole text. ProblemDetail.hint names an override only when every violation is overridable. */
            "prose_rejected",
            /** The prose checker could not judge the draft: the complete source pages the write cites exceed the checker model's input, and no rewrite of the text shrinks them. Agent action: cite fewer or smaller source pages, or stop and report the write. */
            "prose_evidence_too_large",
            /** This prose write (entity, text type, and evidence basis) was already refused by the prose judge five times, so the server refused this send without judging it. Agent action: stop and report the write; only a genuinely new source or evidence basis opens a new write, and an edited payload on the same evidence does not. */
            "text_send_limit_reached",
            /** Name casing failed policy or source check; follow ProblemDetail.hint. */
            "entity_name_casing_rejected",
            /** Cited source does not establish this round or role; follow its detail. */
            "fundraise_evidence_unsupported",
            /** Not the company's own live site; settle its state, then see detail. */
            "website_not_own_live_site",
            /** CVC headcount inherited from its parent; follow ProblemDetail.hint. */
            "cvc_inherited_headcount",
            /** Every source-grounding slot is held by other text writes, so this write was refused before it judged or wrote anything. Agent action: replay the identical request after retryAfterSeconds (also in the Retry-After header). */
            "source_grounding_at_capacity",
            /** A URL was submitted to the wrong write surface. Agent action: move the URL to the specific surface named by ProblemDetail.hint/resolution, for example EntityUrl.urlType=ycombinator via entities urls create instead of News.newsUrlOriginal. */
            "url_surface_misclassification",
            /** Background job processing is disabled on this API. Agent action: stop; this is a service configuration condition, not a retriable caller error. */
            "JOBRUNR_DISABLED",
            /** Background job processing is disabled on this API. Agent action: stop; this is a service configuration condition, not a retriable caller error. */
            "jobrunr_disabled",
            /** A catalog task step names an operation this API instance's command catalog does not expose, so its plan cannot be projected. Causes include rollout skew, configuration or a removed operation. Agent action: have an operator check the selected task catalog and deployed operation list before retrying; do not assume a rollout will restore it. */
            "task_plan_operation_unserved",
            /** Background job storage is down. Agent action: stop until it recovers. */
            "JOBRUNR_STORAGE_UNAVAILABLE",
            /** Background job storage is down. Agent action: stop until it recovers. */
            "jobrunr_storage_unavailable",
            /** Account role lookup failed. Agent action: retry once; persistent failure indicates a service outage. */
            "rbac_lookup_unavailable",
            /** Geocoding provider call failed. Agent action: surface the error; address fields can be submitted without normalization as a fallback. */
            "GEOCODE_PROVIDER_ERROR",
            /** Geocoding provider call failed. Agent action: surface the error; address fields can be submitted without normalization as a fallback. */
            "geocode_provider_error",
            /** Image is blocklisted; follow ProblemDetail.hint, never resend it. */
            "image_blocklist_match",
            /** Image is blank or monochrome; follow ProblemDetail.hint, never resend it. */
            "image_monochrome",
            /** Image is too small; follow ProblemDetail.hint, never resend it. */
            "image_too_small",
            /** Image is a wide banner; follow ProblemDetail.hint, never resend it. */
            "image_wrong_aspect",
            /** Image upload was classified as a monogram (single letter / generated initial) when a real photograph or logo was required. Agent action: supply a non-monogram image or set permitMonogram=true on the read endpoint if a monogram is acceptable for the use case. */
            "image_monogram",
            /** Image upload could not be decoded (corrupt file, unsupported format). Agent action: supply a valid PNG/JPEG/WebP; retrying the same bytes will not pass. */
            "image_unreadable",
            /** Image processing pipeline (resize/encode/hash) threw an unexpected error. Agent action: retry once; persistent failure indicates an infra issue. */
            "image_processing_error",
            /** Logo/photo upload was rejected because the server-side brand-match vision check found it does not depict the target's own brand (a generic favicon, a parent/provider/acquirer mark, an OpenGraph/banner/social card, or an unrelated image). Agent action: supply the target entity's OWN brand mark and re-run; retrying the same image, or any generic/og/banner/parent asset, will not pass. */
            "image_brand_mismatch",
            /** Logo brand comparison could not run because no independent reference mark resolved. Supply a first-party website row with a usable logo or a proven LinkedIn company URL row with the target's own mark, independent of the candidate image. */
            "image_reference_unavailable",
            /** No usable first-party logo found. Set a direct image; do not retry. */
            "logo_first_party_missing",
            /** Dead/parked logo source. Supply a live first-party source; do not retry. */
            "logo_source_dead",
            /** Image is a photo, not a mark; follow ProblemDetail.hint, never resend it. */
            "image_photographic",
            /** An outbound fetch from an external target site (robots.txt, sitemap, page, or logo or thumbnail image) failed after retries or with the breaker open. Agent action: the failure belongs to the target; crawl jobs may fall back to rendered extraction; do not retry immediately. */
            "web_crawl_fetch_failed",
            /** Stored profile URL names another profile; fix or retire it, never retry. */
            "web_profile_identity_mismatch",
            /** A request that must not wait found another request already fetching its source document. Agent action: retry after retryAfterSeconds (also in the Retry-After header); the existing fetch keeps running and this request did not start another. */
            "source_document_fetch_busy",
            /** A crawl-run request named an entity or person that has no current primary website URL. Agent action: add or activate the owner's website URL, then resubmit; retrying the unchanged request cannot succeed. */
            "primary_website_missing",
            /** RSS news-ingest feed fetch failed after retries or with the breaker open. Agent action: inspect the configured feed URL and upstream status; do not retry the enqueue immediately. */
            "news_rss_feed_fetch_failed",
            /** RSS news-ingest article page fetch failed after retries or with the breaker open. Agent action: inspect the source article URL and upstream status; the ingest job may skip that article. */
            "news_rss_article_fetch_failed",
            /** News subscription webhook verification could not connect to delivery.url. Agent action: confirm the endpoint is publicly reachable over https, then subscribe again. */
            "callback_connection_refused",
            /** Webhook verification timed out; answer faster, then resubscribe. */
            "callback_timeout",
            /** News subscription webhook verification failed the TLS handshake. Agent action: serve a publicly trusted certificate for the delivery.url host, then subscribe again. */
            "callback_tls_error",
            /** Webhook verification got a 4xx answer; accept the signed POST, resubscribe. */
            "callback_http_4xx",
            /** Webhook verification got a 5xx answer; fix or wait, then resubscribe. */
            "callback_http_5xx",
            /** News subscription webhook verification got a 2xx answer whose body was not {"challenge":"<nonce>"} with the sent nonce. Agent action: echo the challenge exactly, then subscribe again. */
            "callback_challenge_failed",
            /** Caller already holds the maximum number of news subscriptions. Agent action: unsubscribe one before subscribing again. */
            "news_subscription_limit",
            /** Stored object fetch failed during a read operation. Agent action: retry once with backoff; persistent failure indicates a storage outage or asset deletion. */
            "r2_fetch_failed",
            /** Stored object delete failed during a cleanup operation. Agent action: surface; retrying may produce duplicate-delete errors. */
            "r2_delete_failed",
            /** Stored object upload failed during a write operation. Agent action: retry once with the same payload; persistent failure indicates a storage outage. */
            "r2_upload_failed",
            /** Stored source-document raw bytes could not be served: the stored copy is incomplete or failed digest verification. Agent action: surface; aVenture must repair the stored copy before this body can be read. */
            "source_document_body_unavailable",
            /** A source-document capture stopped before retaining a provider response over this service's configured byte limit. Agent action: this is a designed containment boundary, not a provider outage or a service defect; do not retry the same request expecting a different outcome. */
            "source_document_capture_limit_exceeded",
            /** News similarity cannot run because the target embedding is unavailable or live similarity capacity is full. Agent action: surface the 503 and retry later; this endpoint does not fall back to lexical ranking. */
            "news_similarity_embedding_unavailable",
            /** The news page could not be read consistently; replay the request. */
            "news_page_changed",
            /** Web search is not configured on this API; stop, retries cannot succeed. */
            "search_provider_not_configured",
            /** Search provider call failed. Agent action: inspect detail and source. Provider credential or credit refusals (401, 402, or 407) are terminal: restore the provider credential or credits first. TERMINAL means refused or already retried: record the outage, never resend. TRANSIENT: retry once per Retry-After. */
            "search_provider_error",
            /** A signed-out website search has no stored result; sign in to run it. */
            "search_sign_in_required",
            /** aVenture stopped waiting for a web search or profile scrape the provider is still running and holds no status URL for it; it keeps running and its result is stored. Work that has a status URL answers 202 with that Location instead. Agent action: tell the requester it is taking longer than expected, then after Retry-After retry the same request; this is not a provider failure. */
            "search_still_running",
            /** A lookup was accepted as a lookup job instead of answered in the request: it asked for it with Prefer: respond-async, or its live attempt ran out of time. Agent action: poll the Location status URL after Retry-After. */
            "lookup_still_running",
            /** Name and location exceed the web query limit; shorten them or give a URL. */
            "identification_web_query_too_long",
            /** SEC EDGAR read failed (preview, imports, Form D, facts): outage or throttling. */
            "sec_edgar_fetch_failed",
            /** GitHub repository fetch failed; outages or rate limits affect sync. */
            "github_fetch_failed",
            /** Machine-token sign-in service failed. Retry after retryAfterSeconds. */
            "clerk_m2m_unavailable",
            /** OAuth sign-in failed. Agent action: retry after retryAfterSeconds. */
            "clerk_oauth_unavailable",
            /** Researchly usage API failed. Agent action: retry after retryAfterSeconds. */
            "researchly_usage_unavailable",
            /** LLM inference failed. Retry once with backoff for TRANSIENT only. */
            "INFERENCE_PROVIDER_ERROR",
            /** LLM inference failed. Retry once with backoff for TRANSIENT only. */
            "inference_provider_error",
            /** Text write job ended: stop polling; resubmit if TRANSIENT, else report. */
            "text_write_job_ended",
            /** Logo import was canceled or stopped; read mutationNotApplied. */
            "logo_import_job_ended",
            /** Inference provider sent an empty body; retry once, then check config. */
            "INFERENCE_PROVIDER_RESPONSE_EMPTY",
            /** Inference provider sent an empty body; retry once, then check config. */
            "inference_provider_response_empty",
            /** Inference provider returned invalid JSON; prompt or schema may need adjustment. */
            "INFERENCE_PROVIDER_INVALID_JSON",
            /** Inference provider returned invalid JSON; prompt or schema may need adjustment. */
            "inference_provider_invalid_json",
            /** Language-model configuration is missing; wait until aVenture restores it. */
            "INFERENCE_PROFILES_MISSING",
            /** Language-model configuration is missing; wait until aVenture restores it. */
            "inference_profiles_missing",
            /** Language-model credentials are missing; wait until aVenture restores them. */
            "INFERENCE_PROFILE_API_KEY_MISSING",
            /** Language-model credentials are missing; wait until aVenture restores them. */
            "inference_profile_api_key_missing",
            /** No virus scanner is configured; uploads are refused. Do not retry. */
            "vault_scanner_not_configured",
            /** Vault storage is not configured; uploads are refused. Do not retry. */
            "vault_storage_not_configured",
            /** Library writes are not enabled on this deployment. Do not retry. */
            "vault_writers_not_enabled",
            /** The team seat limit has been reached. Do not retry until a seat frees. */
            "team_seat_limit_reached",
            /** The team owner cannot leave or be removed. Do not retry. */
            "team_owner_cannot_leave",
            /** The last active team admin cannot leave until another admin exists. */
            "team_last_admin_cannot_leave",
            /** The workspace owner cannot leave or be removed. Do not retry. */
            "vault_owner_cannot_leave",
            /** The last active admin cannot leave until another admin exists. */
            "vault_last_admin_cannot_leave",
            /** Account was deleted or revoked. Sign in again with an active account. */
            "account_revoked",
        ]),
        z.string().max(128),
    ])
        .nullish(),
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
            /** The plan's monthly research allowance is used up. It refills at resetAt, often weeks away: stop rather than retry. */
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
    path: z.string().nullish(),
    properties: z.record(z.string(), JsonValueSchema).optional(),
    /** Every rejected passage of a PROSE_REJECTED write, once per problem it shows; absent for every other problem. */
    proseViolation: z.array(ProseViolationSchema).nullish(),
    /** Cap minus used for the limitType meter, never negative. */
    remaining: z.number().int().nullish(),
    requiredRole: z.string().nullish(),
    /** When the limitType meter refills and the request can succeed again. */
    resetAt: z.iso.datetime({ offset: true }).nullish(),
    resolution: ProblemResolutionSchema.nullish(),
    /** Seconds to wait before the same request can succeed. A BILLING_ALLOWANCE meter resets at the UTC month boundary, so this reaches weeks: read limitType before treating it as a burst backoff. */
    retryAfterSeconds: z.number().int().nullish(),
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
//# sourceMappingURL=problem-detail.js.map