// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertMatchScopeSchema } from "./match-scope.js";
import { AlertSignalSchema } from "./signal.js";
import { AlertTargetTypeSchema } from "./target-type.js";
import { EntityListFilterSchema } from "../entity/list-filter.js";
const AlertMutationSchemaDefinition = z.object({
    /** Target entity UUID when targetType is ENTITY. */
    entityId: z.uuid().nullish(),
    /** Whether rule evaluation is paused (default false). */
    isPaused: z.boolean().nullish(),
    matchScope: z.array(AlertMatchScopeSchema).min(1).max(3).nullish(),
    /** Whether matched events are stored for inbox reads (default true). */
    notifyInbox: z.boolean().nullish(),
    /** Whether matched events request push delivery (default false). */
    notifyPush: z.boolean().nullish(),
    /** Ad-hoc entity filter and optional semanticQuery when targetType is QUERY. */
    query: EntityListFilterSchema.nullish(),
    /** Target saved list ID when targetType is SAVED_LIST. */
    savedListId: z.int().nullish(),
    /** Target saved view ID when targetType is SAVED_VIEW. */
    savedViewId: z.int().nullish(),
    /** Signals to monitor. ENTITY and SAVED_LIST support every signal and default to all of them. SAVED_VIEW and QUERY support only SAVED_VIEW_MATCH, which is their default; any other signal answers 422. */
    signal: z.array(AlertSignalSchema).min(1).max(16).nullish(),
    /** Minimum cosine similarity threshold (0.0 to 1.0). Defaults to 0.55 for QUERY and SAVED_VIEW targets, whose matches compare a query with companies, and to 0.72 for ENTITY and SAVED_LIST targets. */
    similarityFloor: z.number().min(0).max(1).nullish(),
    /** Discriminated subject kind (ENTITY, SAVED_LIST, SAVED_VIEW, QUERY). Required on create. SAVED_VIEW and QUERY report newly matching companies only. */
    targetType: AlertTargetTypeSchema.nullish(),
    /** Optional human-readable title for the alert rule. */
    title: z.string().max(120).nullish(),
    /** Maximum ranked similar peers per watched entity (1 to 100, default 25). */
    topK: z.int().min(1).max(100).nullish(),
});
/**
 * Payload for creating an alert rule (POST) or applying an RFC 7396 JSON Merge Patch update (PATCH). Supply exactly one target matching targetType on create.
 *
 * @openapiSchema AlertMutation
 * @contractShape alert.mutation
 * @contractRole canonical
 */
export const AlertMutationSchema = AlertMutationSchemaDefinition;
