import { z } from "zod/v4";
/**
 * Alias types for person NameAlias
 *
 * @openapiSchema PersonAliasType
 * @contractShape person.alias-type
 * @contractRole canonical
 */
export declare const PersonAliasTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    formerName: "formerName";
    maidenName: "maidenName";
    stageName: "stageName";
}>, z.ZodString]> & {
    enum: {
        formerName: "formerName";
        maidenName: "maidenName";
        stageName: "stageName";
    };
};
export type PersonAliasType = z.infer<typeof PersonAliasTypeSchema>;
