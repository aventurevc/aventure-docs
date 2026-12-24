import { z } from "zod/v4";
/**
 * Alternate name used for search and display
 *
 * @openapiSchema EntityNameAliasEntityAliasType
 * @contractShape entity.name-alias-entity-alias-type
 * @contractRole canonical
 */
export declare const EntityNameAliasEntityAliasTypeSchema: z.ZodObject<{
    displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodString;
    type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
}, z.core.$strip>;
export interface EntityNameAliasEntityAliasTypeSchemaInput extends z.input<typeof EntityNameAliasEntityAliasTypeSchema> {
}
export type EntityNameAliasEntityAliasType = z.infer<typeof EntityNameAliasEntityAliasTypeSchema>;
