// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HarnessRunLaneSchemaKnownMembers = z.enum(["live", "interactive", "bulk", "background"]);
/**
 * Queue priority of a run: live (search and lookup) and interactive (one client run) share the interactive queue; bulk (client batch) and background (scheduled work) share the background queue
 *
 * @openapiSchema HarnessRunLane
 * @contractShape harness.run-lane
 * @contractRole canonical
 */
export const HarnessRunLaneSchema = Object.assign(z.union([HarnessRunLaneSchemaKnownMembers, z.string()]), { enum: HarnessRunLaneSchemaKnownMembers.enum });
