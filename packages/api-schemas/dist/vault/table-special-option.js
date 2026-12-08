// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * @openapiSchema VaultTableSpecialOption
 * @contractShape vault.table-special-option
 * @contractRole canonical
 */
export const VaultTableSpecialOptionSchema = z.object({
    /** Clears numeric cell input when selected */
    clearsNumeric: z.boolean(),
    /** Stable uppercase identifier, e.g. BREAKEVEN_OR_POSITIVE */
    key: z
        .string()
        .regex(/^[A-Z][A-Z0-9_]{0,63}$/)
        .max(64),
    /** Human label, e.g. Cash flow positive / Breakeven */
    label: z.string().max(120),
});
