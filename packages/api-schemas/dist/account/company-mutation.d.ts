import { z } from "zod/v4";
declare const AccountCompanyMutationSchemaDefinition: z.ZodObject<{
    entityId: z.ZodUUID;
    website: z.ZodString;
}, z.core.$strip>;
type AccountCompanyMutationDefinition = z.infer<typeof AccountCompanyMutationSchemaDefinition>;
export interface AccountCompanyMutationSchemaInput extends z.input<typeof AccountCompanyMutationSchemaDefinition> {
}
/**
 * @openapiSchema AccountCompanyMutation
 * @contractShape account.company-mutation
 * @contractRole canonical
 */
export declare const AccountCompanyMutationSchema: z.ZodType<AccountCompanyMutationDefinition, AccountCompanyMutationSchemaInput>;
export type AccountCompanyMutation = z.infer<typeof AccountCompanyMutationSchema>;
export {};
