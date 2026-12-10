import { z } from "zod/v4";
declare const VaultLinkCustomFieldAnswerSchemaDefinition: z.ZodObject<{
    identifier: z.ZodString;
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodString;
}, z.core.$strip>;
type VaultLinkCustomFieldAnswerDefinition = z.infer<typeof VaultLinkCustomFieldAnswerSchemaDefinition>;
export interface VaultLinkCustomFieldAnswerSchemaInput extends z.input<typeof VaultLinkCustomFieldAnswerSchemaDefinition> {
}
/**
 * Guest response value captured for a custom share-link field.
 *
 * @openapiSchema VaultLinkCustomFieldAnswer
 * @contractShape vault.link-custom-field-answer
 * @contractRole canonical
 */
export declare const VaultLinkCustomFieldAnswerSchema: z.ZodType<VaultLinkCustomFieldAnswerDefinition, VaultLinkCustomFieldAnswerSchemaInput>;
export type VaultLinkCustomFieldAnswer = z.infer<typeof VaultLinkCustomFieldAnswerSchema>;
export {};
