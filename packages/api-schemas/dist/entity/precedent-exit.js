// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPrecedentExitTypeSchema } from "./precedent-exit-type.js";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
const EntityPrecedentExitSchemaDefinition = z.object({
    /** Disclosed amount in the stated currency: the deal amount for an acquisition, the post-money equity value for an IPO (never the amount raised). */
    amount: z.number().nullish(),
    /** The amount in USD when a dated conversion exists. */
    amountUsd: z.number().nullish(),
    /** ISO 4217 currency of amount. */
    currency: z.string().nullish(),
    /** Canonical UUID of the entity that was acquired or went public. */
    entityId: z.uuid(),
    /** UTC day of the completed acquisition or IPO listing. A Completed or Closed IPO uses its complete funding day, or its complete announcement day if the funding day is unavailable. An IPO report with no status qualifies only for a company public today and uses its complete announcement day, even when a funding day is present. */
    exitDate: z.iso.date(),
    /** Stable event id: the fundraise transaction id, or relationship:<id> for an acquisition no transaction links. */
    exitId: z.string(),
    /** Whether the entity was acquired or listed in an IPO. */
    exitType: EntityPrecedentExitTypeSchema,
    /** Published page that supports the event. */
    publicSource: EntityResearchPublicSourceSchema,
});
/**
 * One completed acquisition of the entity or one completed IPO of the entity, deduplicated by its deal transaction (acquisition) or by issuer (IPO: at most one per company in the window, the most complete cited record: completed or closed with a complete funding day, then completed or closed, then no status for a company public today).
 *
 * @openapiSchema EntityPrecedentExit
 * @contractShape entity.precedent-exit
 * @contractRole canonical
 */
export const EntityPrecedentExitSchema = EntityPrecedentExitSchemaDefinition;
