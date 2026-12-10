// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkCustomFieldTypeSchema } from "./link-custom-field-type.js";
const VaultLinkCustomFieldMutationSchemaDefinition = z.object({
    disabled: z.boolean().nullish(),
    fieldType: VaultLinkCustomFieldTypeSchema.nullish(),
    /** Unique identifier key within the link */
    identifier: z.string().max(120).nullish(),
    /** Visible label shown to guests */
    label: z.string().max(255).nullish(),
    /** Choices when fieldType is select or multi_select. */
    option: z.array(z.string()).nullish(),
    orderIndex: z.int().min(0).nullish(),
    placeholder: z.string().max(255).nullish(),
    required: z.boolean().nullish(),
});
/**
 * Definition for one custom intake field on a direct share link.
 *
 * @openapiSchema VaultLinkCustomFieldMutation
 * @contractShape vault.link-custom-field-mutation
 * @contractRole canonical
 */
export const VaultLinkCustomFieldMutationSchema = VaultLinkCustomFieldMutationSchemaDefinition;
