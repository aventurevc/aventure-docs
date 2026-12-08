import { z } from "zod/v4";
declare const PortfolioContactCreateSchemaDefinition: z.ZodObject<{
    email: z.ZodEmail;
    isPrimary: z.ZodBoolean;
    name: z.ZodString;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioContactCreateDefinition = z.infer<typeof PortfolioContactCreateSchemaDefinition>;
export interface PortfolioContactCreateSchemaInput extends z.input<typeof PortfolioContactCreateSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioContactCreate
 * @endpoint POST /v1/portfolio-companies/{portfolioCompanyId}/contacts
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @usedBySchema PortfolioCompanyCreateSchema
 * @contractShape portfolio.contact-create
 * @contractRole canonical
 */
export declare const PortfolioContactCreateSchema: z.ZodType<PortfolioContactCreateDefinition, PortfolioContactCreateSchemaInput>;
export type PortfolioContactCreate = z.infer<typeof PortfolioContactCreateSchema>;
export {};
//# sourceMappingURL=contact-create.d.ts.map