// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AlertSignalSchemaKnownMembers = z.enum([
    "NEWS",
    "FUNDRAISE",
    "ACQUISITION",
    "SOCIAL",
    "SAVED_VIEW_MATCH",
    "PROFILE_CHANGE",
]);
/**
 * Signal family emitted when a watched entity or query matches a change.
 *
 * @openapiSchema AlertSignal
 * @contractShape alert.signal
 * @contractRole canonical
 */
export const AlertSignalSchema = Object.assign(z.union([AlertSignalSchemaKnownMembers, z.string()]), { enum: AlertSignalSchemaKnownMembers.enum });
