// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Archive state of listed notifications: current inbox, archived, or all
 *
 * @openapiSchema NotificationState
 * @contractShape notification.state
 * @contractRole canonical
 */
export const NotificationStateSchema = z.enum(["current", "archived", "all"]);
