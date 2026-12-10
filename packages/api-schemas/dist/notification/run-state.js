// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const NotificationRunStateSchemaKnownMembers = z.enum([
    "RUNNING",
    "FINISHED",
    "FAILED",
    "QUEUED",
    "STOPPED",
]);
/**
 * Progress of the harness run a notification reports: QUEUED while it waits for a worker, including a started run waiting to retry; RUNNING while a worker holds it; FINISHED when it completed; FAILED when it could not finish; STOPPED when it was stopped before finishing. Until QUEUED and STOPPED are reported, a waiting run reads RUNNING and a stopped run FAILED. Readers accept members they do not yet know.
 *
 * @openapiSchema NotificationRunState
 * @contractShape notification.run-state
 * @contractRole canonical
 */
export const NotificationRunStateSchema = Object.assign(z.union([NotificationRunStateSchemaKnownMembers, z.string()]), { enum: NotificationRunStateSchemaKnownMembers.enum });
