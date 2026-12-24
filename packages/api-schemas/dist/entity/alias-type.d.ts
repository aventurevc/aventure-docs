import { z } from "zod/v4";
/**
 * Kind of an entity alias. alternativeDba is a trade or DBA name, relatedLegal a related legal entity's name, formerName a former legal name, productBrand a fund or product family brand, abbreviation a short form of the name, and registeredOtherName another business name filed with a registry. Writes accept alternativeDba and relatedLegal; another kind is refused unless the record already holds it.
 *
 * @openapiSchema EntityAliasType
 * @contractShape entity.alias-type
 * @contractRole canonical
 */
export declare const EntityAliasTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    abbreviation: "abbreviation";
    alternativeDba: "alternativeDba";
    formerName: "formerName";
    productBrand: "productBrand";
    registeredOtherName: "registeredOtherName";
    relatedLegal: "relatedLegal";
}>, z.ZodString]> & {
    enum: {
        abbreviation: "abbreviation";
        alternativeDba: "alternativeDba";
        formerName: "formerName";
        productBrand: "productBrand";
        registeredOtherName: "registeredOtherName";
        relatedLegal: "relatedLegal";
    };
};
export type EntityAliasType = z.infer<typeof EntityAliasTypeSchema>;
