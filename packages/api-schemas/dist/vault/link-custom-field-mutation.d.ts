import { z } from "zod/v4";
declare const VaultLinkCustomFieldMutationSchemaDefinition: z.ZodObject<{
    disabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    fieldType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        checkbox: "checkbox";
        long_text: "long_text";
        multi_select: "multi_select";
        number: "number";
        phone_number: "phone_number";
        select: "select";
        short_text: "short_text";
        url: "url";
    }>, z.ZodString]> & {
        enum: {
            checkbox: "checkbox";
            long_text: "long_text";
            multi_select: "multi_select";
            number: "number";
            phone_number: "phone_number";
            select: "select";
            short_text: "short_text";
            url: "url";
        };
    }>>;
    identifier: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    option: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    orderIndex: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    placeholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    required: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type VaultLinkCustomFieldMutationDefinition = z.infer<typeof VaultLinkCustomFieldMutationSchemaDefinition>;
export interface VaultLinkCustomFieldMutationSchemaInput extends z.input<typeof VaultLinkCustomFieldMutationSchemaDefinition> {
}
/**
 * Definition for one custom intake field on a direct share link.
 *
 * @openapiSchema VaultLinkCustomFieldMutation
 * @contractShape vault.link-custom-field-mutation
 * @contractRole canonical
 */
export declare const VaultLinkCustomFieldMutationSchema: z.ZodType<VaultLinkCustomFieldMutationDefinition, VaultLinkCustomFieldMutationSchemaInput>;
export type VaultLinkCustomFieldMutation = z.infer<typeof VaultLinkCustomFieldMutationSchema>;
export {};
