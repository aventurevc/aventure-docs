import { z } from "zod/v4";
declare const AccountCompanySchemaDefinition: z.ZodObject<{
    domain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    logoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type AccountCompanyDefinition = z.infer<typeof AccountCompanySchemaDefinition>;
export interface AccountCompanySchemaInput extends z.input<typeof AccountCompanySchemaDefinition> {
}
/**
 * @openapiSchema AccountCompany
 * @contractShape account.company
 * @contractRole canonical
 */
export declare const AccountCompanySchema: z.ZodType<AccountCompanyDefinition, AccountCompanySchemaInput>;
export type AccountCompany = z.infer<typeof AccountCompanySchema>;
export {};
