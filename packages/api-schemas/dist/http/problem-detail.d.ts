import { z } from "zod/v4";
/**
 * RFC 9457 problem response with aVenture extensions.
 *
 * @openapiSchema ProblemDetail
 * @standardProblemResponse
 * @contractShape http.problem-detail
 * @contractRole canonical
 */
export declare const ProblemDetailSchema: z.ZodObject<{
    allowanceType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        COMPANY: "COMPANY";
        ENTITY_BRAND: "ENTITY_BRAND";
        ENTITY_VIEW: "ENTITY_VIEW";
        PERSON: "PERSON";
        PERSON_VIEW: "PERSON_VIEW";
        WEB_SEARCH: "WEB_SEARCH";
    }>, z.ZodString]> & {
        enum: {
            COMPANY: "COMPANY";
            ENTITY_BRAND: "ENTITY_BRAND";
            ENTITY_VIEW: "ENTITY_VIEW";
            PERSON: "PERSON";
            PERSON_VIEW: "PERSON_VIEW";
            WEB_SEARCH: "WEB_SEARCH";
        };
    }>>;
    campusProofRefusal: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        NAME_NOT_DECLARED: "NAME_NOT_DECLARED";
        REGISTRY_CONTACT_MISSING: "REGISTRY_CONTACT_MISSING";
        REGISTRY_CONTACT_NOT_STATED: "REGISTRY_CONTACT_NOT_STATED";
        SITE_UNREADABLE: "SITE_UNREADABLE";
    }>, z.ZodString]> & {
        enum: {
            NAME_NOT_DECLARED: "NAME_NOT_DECLARED";
            REGISTRY_CONTACT_MISSING: "REGISTRY_CONTACT_MISSING";
            REGISTRY_CONTACT_NOT_STATED: "REGISTRY_CONTACT_NOT_STATED";
            SITE_UNREADABLE: "SITE_UNREADABLE";
        };
    }>>;
    circuitBreaker: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    code: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        GEOCODE_PROVIDER_ERROR: "GEOCODE_PROVIDER_ERROR";
        INFERENCE_PROFILES_MISSING: "INFERENCE_PROFILES_MISSING";
        INFERENCE_PROFILE_API_KEY_MISSING: "INFERENCE_PROFILE_API_KEY_MISSING";
        INFERENCE_PROVIDER_ERROR: "INFERENCE_PROVIDER_ERROR";
        INFERENCE_PROVIDER_INVALID_JSON: "INFERENCE_PROVIDER_INVALID_JSON";
        INFERENCE_PROVIDER_RESPONSE_EMPTY: "INFERENCE_PROVIDER_RESPONSE_EMPTY";
        JOBRUNR_DISABLED: "JOBRUNR_DISABLED";
        JOBRUNR_STORAGE_UNAVAILABLE: "JOBRUNR_STORAGE_UNAVAILABLE";
        account_exists: "account_exists";
        account_revoked: "account_revoked";
        async_lookup_sign_in_required: "async_lookup_sign_in_required";
        billing_additional_usage_cap_reached: "billing_additional_usage_cap_reached";
        billing_additional_usage_terms_changed: "billing_additional_usage_terms_changed";
        billing_ai_charge_window_closed: "billing_ai_charge_window_closed";
        billing_allowance_exhausted: "billing_allowance_exhausted";
        billing_checkout_offer_unavailable: "billing_checkout_offer_unavailable";
        billing_complimentary_term: "billing_complimentary_term";
        billing_credit_checkout_closed: "billing_credit_checkout_closed";
        billing_credit_grant_in_flight: "billing_credit_grant_in_flight";
        billing_plan_change_required: "billing_plan_change_required";
        callback_challenge_failed: "callback_challenge_failed";
        callback_connection_refused: "callback_connection_refused";
        callback_http_4xx: "callback_http_4xx";
        callback_http_5xx: "callback_http_5xx";
        callback_timeout: "callback_timeout";
        callback_tls_error: "callback_tls_error";
        caller_admission_expired: "caller_admission_expired";
        clerk_m2m_unavailable: "clerk_m2m_unavailable";
        clerk_oauth_unavailable: "clerk_oauth_unavailable";
        command_line_sign_in_unavailable: "command_line_sign_in_unavailable";
        cvc_inherited_headcount: "cvc_inherited_headcount";
        ein_tax_owner_unverified: "ein_tax_owner_unverified";
        email_confirmation_account_held: "email_confirmation_account_held";
        email_confirmation_code_expired: "email_confirmation_code_expired";
        email_confirmation_code_incorrect: "email_confirmation_code_incorrect";
        email_confirmation_required: "email_confirmation_required";
        entity_name_casing_rejected: "entity_name_casing_rejected";
        fundraise_evidence_unsupported: "fundraise_evidence_unsupported";
        geocode_provider_error: "geocode_provider_error";
        github_fetch_failed: "github_fetch_failed";
        harness_suppression_unverified: "harness_suppression_unverified";
        identification_web_query_too_long: "identification_web_query_too_long";
        image_blocklist_match: "image_blocklist_match";
        image_brand_mismatch: "image_brand_mismatch";
        image_monochrome: "image_monochrome";
        image_monogram: "image_monogram";
        image_photographic: "image_photographic";
        image_processing_error: "image_processing_error";
        image_reference_unavailable: "image_reference_unavailable";
        image_too_small: "image_too_small";
        image_unreadable: "image_unreadable";
        image_wrong_aspect: "image_wrong_aspect";
        inference_profile_api_key_missing: "inference_profile_api_key_missing";
        inference_profiles_missing: "inference_profiles_missing";
        inference_provider_error: "inference_provider_error";
        inference_provider_invalid_json: "inference_provider_invalid_json";
        inference_provider_response_empty: "inference_provider_response_empty";
        jobrunr_disabled: "jobrunr_disabled";
        jobrunr_storage_unavailable: "jobrunr_storage_unavailable";
        logo_first_party_missing: "logo_first_party_missing";
        logo_import_job_ended: "logo_import_job_ended";
        logo_source_dead: "logo_source_dead";
        lookup_still_running: "lookup_still_running";
        news_catalog_revision_discarded: "news_catalog_revision_discarded";
        news_page_changed: "news_page_changed";
        news_rss_article_fetch_failed: "news_rss_article_fetch_failed";
        news_rss_feed_fetch_failed: "news_rss_feed_fetch_failed";
        news_similarity_embedding_unavailable: "news_similarity_embedding_unavailable";
        news_subscription_limit: "news_subscription_limit";
        not_authorized: "not_authorized";
        origin_detail_capacity: "origin_detail_capacity";
        origin_detail_shutdown: "origin_detail_shutdown";
        primary_read_saturated: "primary_read_saturated";
        primary_website_missing: "primary_website_missing";
        prose_evidence_too_large: "prose_evidence_too_large";
        prose_rejected: "prose_rejected";
        query_deadline_shed: "query_deadline_shed";
        r2_delete_failed: "r2_delete_failed";
        r2_fetch_failed: "r2_fetch_failed";
        r2_upload_failed: "r2_upload_failed";
        rateLimited: "rateLimited";
        rate_limited: "rate_limited";
        rbac_lookup_unavailable: "rbac_lookup_unavailable";
        research_binding_conflicts_with_run: "research_binding_conflicts_with_run";
        researchly_usage_unavailable: "researchly_usage_unavailable";
        search_provider_error: "search_provider_error";
        search_provider_not_configured: "search_provider_not_configured";
        search_sign_in_required: "search_sign_in_required";
        search_still_running: "search_still_running";
        sec_edgar_fetch_failed: "sec_edgar_fetch_failed";
        source_document_body_unavailable: "source_document_body_unavailable";
        source_document_capture_limit_exceeded: "source_document_capture_limit_exceeded";
        source_document_fetch_busy: "source_document_fetch_busy";
        source_grounding_at_capacity: "source_grounding_at_capacity";
        subscription_canceled: "subscription_canceled";
        subscription_past_due: "subscription_past_due";
        subscription_paused: "subscription_paused";
        subscription_required: "subscription_required";
        suspectedShellStrip: "suspectedShellStrip";
        suspected_shell_strip: "suspected_shell_strip";
        task_plan_operation_unserved: "task_plan_operation_unserved";
        team_last_admin_cannot_leave: "team_last_admin_cannot_leave";
        team_owner_cannot_leave: "team_owner_cannot_leave";
        team_seat_limit_reached: "team_seat_limit_reached";
        text_send_limit_reached: "text_send_limit_reached";
        text_write_job_ended: "text_write_job_ended";
        unique_id_concurrent_change: "unique_id_concurrent_change";
        unique_id_owner_limit: "unique_id_owner_limit";
        url_surface_misclassification: "url_surface_misclassification";
        vault_last_admin_cannot_leave: "vault_last_admin_cannot_leave";
        vault_owner_cannot_leave: "vault_owner_cannot_leave";
        vault_scanner_not_configured: "vault_scanner_not_configured";
        vault_storage_not_configured: "vault_storage_not_configured";
        vault_writers_not_enabled: "vault_writers_not_enabled";
        web_crawl_fetch_failed: "web_crawl_fetch_failed";
        web_profile_identity_mismatch: "web_profile_identity_mismatch";
        website_not_own_live_site: "website_not_own_live_site";
    }>, z.ZodString]>>>;
    conflictingRecord: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        deletedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        id: z.ZodString;
        isHidden: z.ZodBoolean;
        nameBrand: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        resourceType: z.ZodEnum<{
            blog: "blog";
            content: "content";
            entity: "entity";
            news: "news";
            person: "person";
        }>;
        showOnSitemap: z.ZodBoolean;
        slug: z.ZodString;
    }, z.core.$strip>>>;
    coveringRunId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    detail: z.ZodOptional<z.ZodString>;
    details: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodType<{
        conflictType: string;
        existingJoin: {
            owner: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            };
            urlId: number;
        }[];
        fragmentIgnored: boolean;
        guidance: string;
        normalizedUrl?: string | null | undefined;
        requestedOwner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        url: string;
        urlType: string;
    }, import("../url/duplicate-conflict.ts").UrlDuplicateConflictSchemaInput, z.core.$ZodTypeInternals<{
        conflictType: string;
        existingJoin: {
            owner: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            };
            urlId: number;
        }[];
        fragmentIgnored: boolean;
        guidance: string;
        normalizedUrl?: string | null | undefined;
        requestedOwner: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        url: string;
        urlType: string;
    }, import("../url/duplicate-conflict.ts").UrlDuplicateConflictSchemaInput>>, z.ZodType<{
        candidateEntityId: string[];
        candidatePersonId: string[];
        conflictType: string;
        hint: string;
        normalizedUrl?: string | null | undefined;
        url: string;
        urlType?: string | null | undefined;
    }, import("../strict/url-lookup-conflict.ts").StrictUrlLookupConflictSchemaInput, z.core.$ZodTypeInternals<{
        candidateEntityId: string[];
        candidatePersonId: string[];
        conflictType: string;
        hint: string;
        normalizedUrl?: string | null | undefined;
        url: string;
        urlType?: string | null | undefined;
    }, import("../strict/url-lookup-conflict.ts").StrictUrlLookupConflictSchemaInput>>, z.ZodType<{
        candidate?: {
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
        }[] | null | undefined;
        conflictType: string;
        newsCandidate?: {
            externalId?: string | null | undefined;
            id: number;
            publicationScore: number;
            reason: string[];
            score: number;
            slug?: string | null | undefined;
        }[] | null | undefined;
        overridePath?: string | null | undefined;
        threshold: number;
    }, import("../duplicate/create-review.ts").DuplicateCreateReviewSchemaInput, z.core.$ZodTypeInternals<{
        candidate?: {
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
        }[] | null | undefined;
        conflictType: string;
        newsCandidate?: {
            externalId?: string | null | undefined;
            id: number;
            publicationScore: number;
            reason: string[];
            score: number;
            slug?: string | null | undefined;
        }[] | null | undefined;
        overridePath?: string | null | undefined;
        threshold: number;
    }, import("../duplicate/create-review.ts").DuplicateCreateReviewSchemaInput>>, z.ZodType<{
        availableOverrides: ("ATTACH_INACTIVE" | "REACTIVATE")[];
        conflictType: string;
        slug: string;
        tagId: number;
    }, import("../classification/inactive-tag-details.ts").ClassificationInactiveTagDetailsSchemaInput, z.core.$ZodTypeInternals<{
        availableOverrides: ("ATTACH_INACTIVE" | "REACTIVATE")[];
        conflictType: string;
        slug: string;
        tagId: number;
    }, import("../classification/inactive-tag-details.ts").ClassificationInactiveTagDetailsSchemaInput>>, z.ZodType<{
        conflictingArticleId: number;
        conflictingArticleSlug: string;
        conflictingArticleTitle: string;
        conflictType: string;
    }, import("../news/source-url-conflict.ts").NewsSourceUrlConflictSchemaInput, z.core.$ZodTypeInternals<{
        conflictingArticleId: number;
        conflictingArticleSlug: string;
        conflictingArticleTitle: string;
        conflictType: string;
    }, import("../news/source-url-conflict.ts").NewsSourceUrlConflictSchemaInput>>]>>>;
    disposition: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        TERMINAL: "TERMINAL";
        TRANSIENT: "TRANSIENT";
    }>>>;
    error: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodString>>>;
    existingRecordId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    existingRedirect: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        newUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        oldUrl: z.ZodString;
        targetCurrentSlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        targetId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        targetResourceType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            blog: "blog";
            content: "content";
            entity: "entity";
            news: "news";
            person: "person";
        }>>>;
    }, z.core.$strip>>>;
    feId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    field: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    filedRunId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    hammingDistance: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instance: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    limitType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        AGENT_HELP: "AGENT_HELP";
        BILLING_ADDITIONAL_USAGE: "BILLING_ADDITIONAL_USAGE";
        BILLING_ALLOWANCE: "BILLING_ALLOWANCE";
        FORM: "FORM";
        GLOBAL: "GLOBAL";
        IP: "IP";
        NATURAL_SEARCH: "NATURAL_SEARCH";
        SUBNET: "SUBNET";
        UNKNOWN: "UNKNOWN";
        WEB_SEARCH: "WEB_SEARCH";
    }>, z.ZodString]>>>;
    matchedBlocklistKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    mediaType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    moderationReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    mutationNotApplied: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    path: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("./json-value.ts").JsonValue, import("./json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("./json-value.ts").JsonValue, import("./json-value.ts").JsonValue>>>>;
    proseViolation: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        claim?: string | null | undefined;
        field?: string | null | undefined;
        fix?: string | null | undefined;
        overridable: boolean;
        passage: string;
        problem: string;
        reason: string;
        supportedWording?: string | null | undefined;
        unsupportedSpan?: string[] | null | undefined;
    }, import("../prose/violation.ts").ProseViolationSchemaInput, z.core.$ZodTypeInternals<{
        claim?: string | null | undefined;
        field?: string | null | undefined;
        fix?: string | null | undefined;
        overridable: boolean;
        passage: string;
        problem: string;
        reason: string;
        supportedWording?: string | null | undefined;
        unsupportedSpan?: string[] | null | undefined;
    }, import("../prose/violation.ts").ProseViolationSchemaInput>>>>>;
    remaining: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    requiredRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resetAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    resolution: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        acceptedValue: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        action: z.ZodEnum<{
            authenticate: "authenticate";
            removeParameter: "removeParameter";
            reviewCandidates: "reviewCandidates";
            setField: "setField";
            setParameter: "setParameter";
            useEndpoint: "useEndpoint";
        }>;
        endpoint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fieldPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        parameter: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        retryable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    }, z.core.$strip>>>;
    retryAfterSeconds: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    spanId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodInt>;
    suggestion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    suggestions: z.ZodOptional<z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodString>>>;
    suspectedFragment: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    title: z.ZodOptional<z.ZodString>;
    traceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    type: z.ZodOptional<z.ZodString>;
    unknownParameters: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    unmetGateId: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    used: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    validParameters: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    value: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    windowSeconds: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export interface ProblemDetailSchemaInput extends z.input<typeof ProblemDetailSchema> {
}
export type ProblemDetail = z.infer<typeof ProblemDetailSchema>;
//# sourceMappingURL=problem-detail.d.ts.map