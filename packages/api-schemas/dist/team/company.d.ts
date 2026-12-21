import { z } from "zod/v4";
declare const TeamCompanySchemaDefinition: z.ZodObject<{
    appliesNameEdit: z.ZodOptional<z.ZodBoolean>;
    domain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    domainVerified: z.ZodOptional<z.ZodBoolean>;
    entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    legalName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    logoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamCompanyDefinition = z.infer<typeof TeamCompanySchemaDefinition>;
export interface TeamCompanySchemaInput extends z.input<typeof TeamCompanySchemaDefinition> {
}
/**
 * The aVenture company profile a website resolves to, for a team to link
 *
 * @openapiSchema TeamCompany
 * @contractShape team.company
 * @contractRole canonical
 */
export declare const TeamCompanySchema: z.ZodType<TeamCompanyDefinition, TeamCompanySchemaInput>;
export type TeamCompany = z.infer<typeof TeamCompanySchema>;
export {};
