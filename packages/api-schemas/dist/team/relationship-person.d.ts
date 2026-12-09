import { z } from "zod/v4";
declare const TeamRelationshipPersonSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    email: z.ZodString;
    id: z.ZodUUID;
    isPrimary: z.ZodBoolean;
    latestEmailStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    personEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    relationshipId: z.ZodUUID;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodISODateTime;
    userId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type TeamRelationshipPersonDefinition = z.infer<typeof TeamRelationshipPersonSchemaDefinition>;
export interface TeamRelationshipPersonSchemaInput extends z.input<typeof TeamRelationshipPersonSchemaDefinition> {
}
/**
 * @openapiSchema TeamRelationshipPerson
 * @contractShape team.relationship-person
 * @contractRole canonical
 */
export declare const TeamRelationshipPersonSchema: z.ZodType<TeamRelationshipPersonDefinition, TeamRelationshipPersonSchemaInput>;
export type TeamRelationshipPerson = z.infer<typeof TeamRelationshipPersonSchema>;
export {};
