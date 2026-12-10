// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkCustomFieldTypeSchemaKnownMembers = z.enum([
    "short_text",
    "long_text",
    "number",
    "phone_number",
    "url",
    "checkbox",
    "select",
    "multi_select",
]);
/**
 * Input widget type rendered on the guest gate before document viewing.
 *
 * @openapiSchema VaultLinkCustomFieldType
 * @contractShape vault.link-custom-field-type
 * @contractRole canonical
 */
export const VaultLinkCustomFieldTypeSchema = Object.assign(z.union([VaultLinkCustomFieldTypeSchemaKnownMembers, z.string()]), { enum: VaultLinkCustomFieldTypeSchemaKnownMembers.enum });
