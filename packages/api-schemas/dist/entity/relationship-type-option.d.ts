import { z } from "zod/v4";
declare const EntityRelationshipTypeOptionSchemaDefinition: z.ZodObject<{
    acquisitionManaged: z.ZodBoolean;
    alias: z.ZodArray<z.ZodString>;
    canonical: z.ZodString;
    description: z.ZodString;
    direction: z.ZodUnion<readonly [z.ZodEnum<{
        directional: "directional";
        symmetric: "symmetric";
        typeOriented: "typeOriented";
    }>, z.ZodString]> & {
        enum: {
            directional: "directional";
            symmetric: "symmetric";
            typeOriented: "typeOriented";
        };
    };
    exclusiveRelationshipType: z.ZodArray<z.ZodString>;
    joinable: z.ZodBoolean;
    pairRule: z.ZodString;
    readOnly: z.ZodBoolean;
    sourceRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    targetRole: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type EntityRelationshipTypeOptionDefinition = z.infer<typeof EntityRelationshipTypeOptionSchemaDefinition>;
export interface EntityRelationshipTypeOptionSchemaInput extends z.input<typeof EntityRelationshipTypeOptionSchemaDefinition> {
}
/**
 * Published relationship catalog row. Directional values use sourceRole and targetRole to name sourceEntityId and targetEntityId.
 *
 * @openapiSchema EntityRelationshipTypeOption
 * @contractShape entity.relationship-type-option
 * @contractRole canonical
 */
export declare const EntityRelationshipTypeOptionSchema: z.ZodType<EntityRelationshipTypeOptionDefinition, EntityRelationshipTypeOptionSchemaInput>;
export type EntityRelationshipTypeOption = z.infer<typeof EntityRelationshipTypeOptionSchema>;
export {};
