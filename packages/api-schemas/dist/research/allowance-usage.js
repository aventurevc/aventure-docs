// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ResearchAllowanceSchema } from "./allowance.js";
const ResearchAllowanceUsageSchemaDefinition = z.object({
    /** Research runs on company targets, new or existing */
    company: ResearchAllowanceSchema,
    /** Company brand summary reads (names, logos, links, tags) */
    entityBrand: ResearchAllowanceSchema,
    /** Company profile views; shares included usage with personView only while Free profile allowances reset monthly. */
    entityView: ResearchAllowanceSchema,
    /** Deprecated: replaced by company, which it mirrors. */
    newCompany: ResearchAllowanceSchema,
    /** Deprecated: replaced by person, which it mirrors. */
    newPerson: ResearchAllowanceSchema,
    /** Research runs on person-profile targets, new or existing */
    person: ResearchAllowanceSchema,
    /** Person profile views; shares included usage with entityView only while Free profile allowances reset monthly. */
    personView: ResearchAllowanceSchema,
    /** Today's included search usage; null when the account has no daily search gate. */
    search: ResearchAllowanceSchema.nullish(),
    /** Deprecated: replaced by company, which it mirrors. */
    update: ResearchAllowanceSchema,
    /** Deprecated: replaced by person, which it mirrors. */
    updatePerson: ResearchAllowanceSchema,
    webSearch: ResearchAllowanceSchema,
});
/**
 * @openapiSchema ResearchAllowanceUsage
 * @contractShape research.allowance-usage
 * @contractRole canonical
 */
export const ResearchAllowanceUsageSchema = ResearchAllowanceUsageSchemaDefinition;
