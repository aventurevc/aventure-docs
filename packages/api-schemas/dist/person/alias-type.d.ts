import { z } from "zod/v4";
/**
 * Alias types for person NameAlias
 *
 * @openapiSchema PersonAliasType
 * @contractShape person.alias-type
 * @contractRole canonical
 */
export declare const PersonAliasTypeSchema: z.ZodEnum<{
    formerName: "formerName";
    maidenName: "maidenName";
    stageName: "stageName";
}>;
export type PersonAliasType = z.infer<typeof PersonAliasTypeSchema>;
