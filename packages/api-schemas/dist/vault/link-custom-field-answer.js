// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkCustomFieldAnswerSchemaDefinition = z.object({
    identifier: z.string().max(120),
    label: z.string().max(255).nullish(),
    value: z.string().max(4000),
});
/**
 * Guest response value captured for a custom share-link field.
 *
 * @openapiSchema VaultLinkCustomFieldAnswer
 * @contractShape vault.link-custom-field-answer
 * @contractRole canonical
 */
export const VaultLinkCustomFieldAnswerSchema = VaultLinkCustomFieldAnswerSchemaDefinition;
