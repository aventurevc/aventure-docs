// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingLocalizedAllowanceLabelSchemaDefinition = z.object({
    /** English is the only supported language today. Use en or en followed by a region of two letters or three digits, such as en-US or en-001. Matching ignores case. */
    localeTag: z
        .string()
        .regex(/^[Ee][Nn](?:-(?:[A-Za-z]{2}|[0-9]{3}))?(?![\s\S])/)
        .max(6),
    /** Single-line plain text with at least one Latin letter. Use letters, digits, spaces, and ordinary punctuation. Name what is counted (for example, Company profiles), not a period. API and Pay as You Go wording is not allowed. */
    title: z
        .string()
        .regex(new RegExp("^(?=.*[A-Za-z])[A-Za-z0-9 .,;:!?&'\"()/+-]+(?![\\s\\S])"))
        .min(1)
        .max(80),
});
/**
 * The name of one billing allowance in one language or regional variant.
 *
 * @openapiSchema BillingLocalizedAllowanceLabel
 * @contractShape billing.localized-allowance-label
 * @contractRole canonical
 */
export const BillingLocalizedAllowanceLabelSchema = BillingLocalizedAllowanceLabelSchemaDefinition;
