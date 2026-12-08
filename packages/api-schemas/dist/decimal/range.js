// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const DecimalRangeSchemaDefinition = z.object({
    /** Inclusive maximum decimal number, such as 220000 or 123456.78. */
    max: z.number().nullish(),
    /** Inclusive minimum decimal number, such as 220000 or 123456.78. */
    min: z.number().nullish(),
});
/**
 * Decimal range for monetary and numeric filter criteria
 *
 * @openapiSchema DecimalRange
 * @contractShape decimal.range
 * @contractRole canonical
 */
export const DecimalRangeSchema = DecimalRangeSchemaDefinition;
