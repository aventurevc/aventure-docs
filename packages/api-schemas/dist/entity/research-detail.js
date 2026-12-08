// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
import { EntityResearchValueTypeSchema } from "./research-value-type.js";
import { ResearchDerivedRangeSchema } from "../research/derived-range.js";
const EntityResearchDetailSchemaDefinition = z.object({
    /** Date the research detail applies to, preserving the source's calendar or timestamp precision. */
    asOfDate: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Eligibility as a current fact at response time; multiple rows may be eligible. Select the first eligible row in the returned authoritative order. */
    currentEligible: z.boolean().nullish(),
    /** Exact monetary amount as a plain decimal string. Absent on legacy Double-only facts; never reconstruct exactness from discreteValue. */
    decimalValue: z.string().nullish(),
    /** Read-only range derived only for targetDateAbsolute detail rows */
    derivedRange: ResearchDerivedRangeSchema.nullish(),
    discreteValue: z.number().nullish(),
    /** Entity id (UUID) */
    entityId: z.uuid(),
    id: z.int(),
    /** Source-stated measurement/accounting basis; null means unknown. */
    measurementBasis: z.string().nullish(),
    /** Published page behind this value, read from the provenance event that wrote it; absent for internal sources. */
    publicSource: EntityResearchPublicSourceSchema.nullish(),
    /** Source-stated reporting scope; null means unknown. */
    reportingScope: z.string().nullish(),
    textValue: z.string().nullish(),
    typeResearchDetail: z.string(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
    valueResearchDetail: z.string().nullish(),
    valueType: EntityResearchValueTypeSchema,
});
/**
 * Research detail record for an entity.
 *
 * @openapiSchema EntityResearchDetail
 * @contractShape entity.research-detail
 * @contractRole canonical
 */
export const EntityResearchDetailSchema = EntityResearchDetailSchemaDefinition;
