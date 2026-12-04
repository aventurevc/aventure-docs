// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressSchema } from "../address/address.js";
import { EmployeeCountSchema } from "../employee/count.js";
/**
 * Compact bounded enrichment summary for entity tab rows: short summary, current industries, operating headquarters, total funding raised in USD, and latest employee count.
 *
 * @openapiSchema EntitySummarySignals
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/acquisitions
 * @endpoint GET /v1/entities/{entityId}/acquisitions/{relationshipId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityAcquisitionSchema
 * @usedBySchema EntityRelationshipSchema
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
//# sourceMappingURL=summary-signals.js.map