import { z } from "zod/v4";
declare const AccountPersonSchemaDefinition: z.ZodObject<{
    imagePath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    personId: z.ZodUUID;
    publicPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type AccountPersonDefinition = z.infer<typeof AccountPersonSchemaDefinition>;
export interface AccountPersonSchemaInput extends z.input<typeof AccountPersonSchemaDefinition> {
}
/**
 * The research person record linked to the caller's account. Name, public path, and image are read live and absent when the record is unavailable.
 *
 * @openapiSchema AccountPerson
 * @contractShape account.person
 * @contractRole canonical
 */
export declare const AccountPersonSchema: z.ZodType<AccountPersonDefinition, AccountPersonSchemaInput>;
export type AccountPerson = z.infer<typeof AccountPersonSchema>;
export {};
