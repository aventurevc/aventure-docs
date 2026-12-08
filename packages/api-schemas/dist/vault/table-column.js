// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableColumnTypeSchema } from "./table-column-type.js";
import { VaultTableSpecialOptionSchema } from "./table-special-option.js";
const VaultTableColumnSchemaDefinition = z.object({
    /** Timestamp when this column was archived from active collection templates */
    archivedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Stable snake_case metric key shared across reporting periods */
    columnKey: z.string(),
    /** ISO-4217 currency code for currency columns when overriding table default */
    currencyCode: z.string().nullish(),
    /** Optional guidance or period range note shown beneath the metric input */
    helpText: z.string().nullish(),
    id: z.uuid(),
    label: z.string(),
    position: z.int(),
    required: z.boolean(),
    /** Optional accordion or section header label */
    sectionLabel: z.string().nullish(),
    /** Allowed options when valueType is SELECT */
    selectOption: z.array(z.string()),
    /** Optional non-numeric special answer option supported by this column */
    specialOption: VaultTableSpecialOptionSchema.nullish(),
    /** Unit label displayed alongside numeric values (for example months or USD) */
    unitLabel: z.string().nullish(),
    valueType: VaultTableColumnTypeSchema,
});
/**
 * @openapiSchema VaultTableColumn
 * @contractShape vault.table-column
 * @contractRole canonical
 */
export const VaultTableColumnSchema = VaultTableColumnSchemaDefinition;
