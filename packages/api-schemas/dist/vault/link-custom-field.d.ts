import { z } from "zod/v4";
declare const VaultLinkCustomFieldSchemaDefinition: z.ZodObject<{
    disabled: z.ZodBoolean;
    fieldType: z.ZodUnion<readonly [z.ZodEnum<{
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
    };
    id: z.ZodUUID;
    identifier: z.ZodString;
    label: z.ZodString;
    option: z.ZodArray<z.ZodString>;
    orderIndex: z.ZodInt;
    placeholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    required: z.ZodBoolean;
}, z.core.$strip>;
type VaultLinkCustomFieldDefinition = z.infer<typeof VaultLinkCustomFieldSchemaDefinition>;
export interface VaultLinkCustomFieldSchemaInput extends z.input<typeof VaultLinkCustomFieldSchemaDefinition> {
}
/**
 * One custom question guests fill out before opening a share link.
 *
 * @openapiSchema VaultLinkCustomField
 * @contractShape vault.link-custom-field
 * @contractRole canonical
 */
export declare const VaultLinkCustomFieldSchema: z.ZodType<VaultLinkCustomFieldDefinition, VaultLinkCustomFieldSchemaInput>;
export type VaultLinkCustomField = z.infer<typeof VaultLinkCustomFieldSchema>;
export {};
