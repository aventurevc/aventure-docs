// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkCustomFieldTypeSchema } from "./link-custom-field-type.js";
const VaultLinkCustomFieldSchemaDefinition = z.object({
    disabled: z.boolean(),
    fieldType: VaultLinkCustomFieldTypeSchema,
    id: z.uuid(),
    /** Unique key within this link identifying the answer. */
    identifier: z.string(),
    label: z.string(),
    /** Selectable choices when fieldType is select or multi_select. */
    option: z.array(z.string()),
    orderIndex: z.int(),
    placeholder: z.string().nullish(),
    required: z.boolean(),
});
/**
 * One custom question guests fill out before opening a share link.
 *
 * @openapiSchema VaultLinkCustomField
 * @contractShape vault.link-custom-field
 * @contractRole canonical
 */
export const VaultLinkCustomFieldSchema = VaultLinkCustomFieldSchemaDefinition;
