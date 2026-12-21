import { z } from "zod/v4";
declare const TeamCreateSchemaDefinition: z.ZodObject<{
    name: z.ZodNullable<z.ZodString>;
    timezone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamCreateDefinition = z.infer<typeof TeamCreateSchemaDefinition>;
export interface TeamCreateSchemaInput extends z.input<typeof TeamCreateSchemaDefinition> {
}
/**
 * @openapiSchema TeamCreate
 * @contractShape team.create
 * @contractRole canonical
 */
export declare const TeamCreateSchema: z.ZodType<TeamCreateDefinition, TeamCreateSchemaInput>;
export type TeamCreate = z.infer<typeof TeamCreateSchema>;
export {};
