import { z } from "zod/v4";
declare const TeamRelationshipContactCreateSchemaDefinition: z.ZodObject<{
    email: z.ZodEmail;
    isPrimary: z.ZodBoolean;
    name: z.ZodString;
    personEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRelationshipContactCreateDefinition = z.infer<typeof TeamRelationshipContactCreateSchemaDefinition>;
export interface TeamRelationshipContactCreateSchemaInput extends z.input<typeof TeamRelationshipContactCreateSchemaDefinition> {
}
/**
 * Create input for a contact belonging to a team relationship.
 *
 * @openapiSchema TeamRelationshipContactCreate
 * @contractShape team.relationship-contact-create
 * @contractRole canonical
 */
export declare const TeamRelationshipContactCreateSchema: z.ZodType<TeamRelationshipContactCreateDefinition, TeamRelationshipContactCreateSchemaInput>;
export type TeamRelationshipContactCreate = z.infer<typeof TeamRelationshipContactCreateSchema>;
/**
 * @deprecated Use TeamRelationshipContactCreateSchema instead.
 * @openapiSchema TeamRelationshipContactCreate
 * @contractShape team.relationship-contact-create
 * @contractRole projection
 */
export { TeamRelationshipContactCreateSchema as PortfolioContactCreateSchema, type TeamRelationshipContactCreate as PortfolioContactCreate, type TeamRelationshipContactCreateSchemaInput as PortfolioContactCreateSchemaInput, };
