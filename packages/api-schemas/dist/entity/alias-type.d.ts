import { z } from "zod/v4";
/**
 * Alias types for entity NameAlias
 *
 * @openapiSchema EntityAliasType
 * @contractShape entity.alias-type
 * @contractRole canonical
 */
export declare const EntityAliasTypeSchema: z.ZodEnum<{
    alternativeDba: "alternativeDba";
    relatedLegal: "relatedLegal";
}>;
export type EntityAliasType = z.infer<typeof EntityAliasTypeSchema>;
