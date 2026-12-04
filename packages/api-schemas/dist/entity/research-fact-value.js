// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityResearchValueTypeSchema } from "./research-value-type.js";
import { EntityValuationDataConfidenceSchema } from "./valuation-data-confidence.js";
const EntityResearchFactValueSchemaDefinition = z.object({
    /** Date the research fact applies to, preserving the source's calendar or timestamp precision. */
    asOfDate: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Whether this fact counts as current, taken from its research detail. */
    currentEligible: z.boolean().nullish(),
    dataConfidence: EntityValuationDataConfidenceSchema.nullish(),
    /** Date-valued research fact, preserving the source's year, month, day, or timestamp precision. */
    dateValue: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Lossless monetary decimal string; numericValue is only its legacy approximation. Absent for legacy-only numbers. */
    decimalValue: z.string().nullish(),
    /** Source-stated measurement/accounting basis; null means unknown. */
    measurementBasis: z.string().nullish(),
    numericValue: z.number().nullish(),
    referenceValue: z.string().nullish(),
    /** Source-stated reporting scope; null means unknown. */
    reportingScope: z.string().nullish(),
    source: z.string().nullish(),
    textValue: z.string().nullish(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
    valueType: EntityResearchValueTypeSchema,
});
/**
 * A typed research fact value, nested under the entity's research fields
 *
 * @openapiSchema EntityResearchFactValue
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/people/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/acquisitions
 * @endpoint GET /v1/entities/{entityId}/acquisitions/{relationshipId}
 * @endpoint GET /v1/entities/{entityId}/employee-counts
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/investors/people
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/people/{personId}
 * @endpoint GET /v1/people/{personId}/graph
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/people/lookup-batch
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EmployeeCountSchema
 * @contractShape entity.research-fact-value
 * @contractRole canonical
 */
export const EntityResearchFactValueSchema = EntityResearchFactValueSchemaDefinition;
//# sourceMappingURL=research-fact-value.js.map