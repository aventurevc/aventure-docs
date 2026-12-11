// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * ACQUIRED for a completed acquisition; IPO for a completed initial public offering.
 *
 * @openapiSchema EntityPrecedentExitType
 * @contractShape entity.precedent-exit-type
 * @contractRole canonical
 */
export const EntityPrecedentExitTypeSchema = z.enum(["ACQUIRED", "IPO"]);
