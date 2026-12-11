// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertMatchScopeSchema } from "./match-scope.js";
import { AlertSignalSchema } from "./signal.js";
import { AlertTargetTypeSchema } from "./target-type.js";
import { EntityListFilterSchema } from "../entity/list-filter.js";
const AlertSchemaDefinition = z.object({
    /** Timestamp when the alert rule was created. */
    createdAt: z.iso.datetime({ offset: true }),
    /** Watched entity UUID when targetType is ENTITY. */
    entityId: z.uuid().nullish(),
    /** Unique alert rule identifier. */
    id: z.uuid(),
    /** Whether matching is temporarily paused for this alert rule. */
    isPaused: z.boolean(),
    /** Combinable match scopes active for this alert rule. */
    matchScope: z.array(AlertMatchScopeSchema),
    /** Whether matched events appear in the caller's alert event feed. */
    notifyInbox: z.boolean(),
    /** Whether matched events request push delivery. */
    notifyPush: z.boolean(),
    /** Ad-hoc entity filter and optional semanticQuery when targetType is QUERY. */
    query: EntityListFilterSchema.nullish(),
    /** Watched saved list ID when targetType is SAVED_LIST. */
    savedListId: z.int().nullish(),
    /** Watched saved view ID when targetType is SAVED_VIEW. */
    savedViewId: z.int().nullish(),
    /** Signals that trigger events for this alert rule. */
    signal: z.array(AlertSignalSchema),
    /** Minimum cosine similarity score (0.0 to 1.0) required for SEMANTIC_SIMILAR and semanticQuery matches. */
    similarityFloor: z.number(),
    /** Discriminated kind of subject this alert rule watches. */
    targetType: AlertTargetTypeSchema,
    /** Optional caller-chosen label for this alert rule. */
    title: z.string().max(120).nullish(),
    /** Maximum ranked similar peers considered per watched entity (1 to 100). */
    topK: z.int(),
    /** Timestamp when the alert rule was last updated. */
    updatedAt: z.iso.datetime({ offset: true }),
    /** Monotonic revision counter used for strong ETag and If-Match concurrency checks. */
    version: z.int(),
    /** Instant before which the attached webhook subscription must be refreshed. */
    webhookRefreshBefore: z.iso.datetime({ offset: true }).nullish(),
    /** Attached HTTPS webhook URL for alert.triggered push delivery, when subscribed. */
    webhookUrl: z.string().nullish(),
});
/**
 * Unified alert rule watching an entity, saved list, saved view, or ad-hoc query across combinable match scopes and signals. Signing secrets are never returned.
 *
 * @openapiSchema Alert
 * @contractShape alert.alert
 * @contractRole canonical
 */
export const AlertSchema = AlertSchemaDefinition;
