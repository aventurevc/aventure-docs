import { z } from "zod/v4";
declare const AccountCompanySuggestionSchemaDefinition: z.ZodObject<{
    domain: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    publicPath: z.ZodString;
}, z.core.$strip>;
type AccountCompanySuggestionDefinition = z.infer<typeof AccountCompanySuggestionSchemaDefinition>;
export interface AccountCompanySuggestionSchemaInput extends z.input<typeof AccountCompanySuggestionSchemaDefinition> {
}
/**
 * @openapiSchema AccountCompanySuggestion
 * @contractShape account.company-suggestion
 * @contractRole canonical
 */
export declare const AccountCompanySuggestionSchema: z.ZodType<AccountCompanySuggestionDefinition, AccountCompanySuggestionSchemaInput>;
export type AccountCompanySuggestion = z.infer<typeof AccountCompanySuggestionSchema>;
export {};
