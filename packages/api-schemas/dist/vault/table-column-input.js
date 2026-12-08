// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableColumnTypeSchema } from "./table-column-type.js";
import { VaultTableSpecialOptionSchema } from "./table-special-option.js";
const VaultTableColumnInputSchemaDefinition = z.object({
    archived: z.boolean(),
    /** Stable snake_case identifier shared across campaigns */
    columnKey: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,63}$/)
        .max(64),
    currencyCode: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    helpText: z.string().max(500).nullish(),
    label: z.string().max(240),
    required: z.boolean(),
    sectionLabel: z.string().max(120).nullish(),
    selectOption: z.array(z.string().max(120)),
    specialOption: VaultTableSpecialOptionSchema.nullish(),
    unitLabel: z.string().max(40).nullish(),
    valueType: VaultTableColumnTypeSchema,
});
/**
 * @openapiSchema VaultTableColumnInput
 * @endpoint POST /v1/teams/{teamId}/tables
 * @endpoint PATCH /v1/tables/{tableId}
 * @usedBySchema VaultTableCreateSchema
 * @usedBySchema VaultTableMutationSchema
 * @contractShape vault.table-column-input
 * @contractRole canonical
 */
export const VaultTableColumnInputSchema = VaultTableColumnInputSchemaDefinition;
//# sourceMappingURL=table-column-input.js.map