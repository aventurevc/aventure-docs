// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ResearchValueShapeTypeSchemaKnownMembers = z.enum([
    "acceleratorParticipation",
    "enumeratedToken",
    "freeText",
    "isoCurrencyCode",
    "monetaryFlow",
    "monetaryFlowOverPeriod",
    "monetaryStock",
    "numericCount",
    "numericCountOrRange",
    "numericGrowthRate",
    "numericRatio",
    "numericScore",
    "targetDateAbsolute",
]);
/**
 * Closed write-time value shape token. Shape, not valueType, selects which write fields and validation rules apply.
 *
 * @openapiSchema ResearchValueShapeType
 * @contractShape research.value-shape-type
 * @contractRole canonical
 */
export const ResearchValueShapeTypeSchema = Object.assign(z.union([ResearchValueShapeTypeSchemaKnownMembers, z.string()]), { enum: ResearchValueShapeTypeSchemaKnownMembers.enum });
