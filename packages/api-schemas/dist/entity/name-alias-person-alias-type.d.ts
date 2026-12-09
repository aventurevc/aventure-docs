import { z } from "zod/v4";
declare const EntityNameAliasPersonAliasTypeSchemaDefinition: z.ZodObject<{
    displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodString;
    type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        formerName: "formerName";
        maidenName: "maidenName";
        stageName: "stageName";
    }>, z.ZodString]> & {
        enum: {
            formerName: "formerName";
            maidenName: "maidenName";
            stageName: "stageName";
        };
    }>>;
}, z.core.$strip>;
type EntityNameAliasPersonAliasTypeDefinition = z.infer<typeof EntityNameAliasPersonAliasTypeSchemaDefinition>;
export interface EntityNameAliasPersonAliasTypeSchemaInput extends z.input<typeof EntityNameAliasPersonAliasTypeSchemaDefinition> {
}
/**
 * Alternate name used for search and display
 *
 * @openapiSchema EntityNameAliasPersonAliasType
 * @contractShape entity.name-alias-person-alias-type
 * @contractRole canonical
 */
export declare const EntityNameAliasPersonAliasTypeSchema: z.ZodType<EntityNameAliasPersonAliasTypeDefinition, EntityNameAliasPersonAliasTypeSchemaInput>;
export type EntityNameAliasPersonAliasType = z.infer<typeof EntityNameAliasPersonAliasTypeSchema>;
export {};
