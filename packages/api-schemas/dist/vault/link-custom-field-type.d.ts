import { z } from "zod/v4";
/**
 * Input widget type rendered on the guest gate before document viewing.
 *
 * @openapiSchema VaultLinkCustomFieldType
 * @contractShape vault.link-custom-field-type
 * @contractRole canonical
 */
export declare const VaultLinkCustomFieldTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type VaultLinkCustomFieldType = z.infer<typeof VaultLinkCustomFieldTypeSchema>;
