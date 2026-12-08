// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressSchema } from "../address/address.js";
import { EmployeeCountSchema } from "../employee/count.js";
/**
 * Compact bounded enrichment summary for entity tab rows: short summary, current industries, operating headquarters, total funding raised in USD, and latest employee count.
 *
 * @openapiSchema EntitySummarySignals
 * @contractShape entity.summary-signals
 * @contractRole canonical
 */
export const EntitySummarySignalsSchema = z.object({
    /** Latest known employee count observation when available. */
    employeeCount: EmployeeCountSchema.nullish(),
    /** Current dominant operating headquarters when known. */
    hq: AddressSchema.nullish(),
    /** Current primary industry classification tags. */
    industry: z.array(z.string()),
    /** Concise entity summary text (summary text record) when present. */
    short: z.string().nullish(),
    /** Total capital raised in USD, each round converted at its announcement-date rate; null when no round converts to USD or no funding is known. */
    totalRaisedUsd: z.number().nullish(),
});
