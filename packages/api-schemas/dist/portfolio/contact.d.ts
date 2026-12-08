import { z } from "zod/v4";
declare const PortfolioContactSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    email: z.ZodString;
    id: z.ZodUUID;
    isPrimary: z.ZodBoolean;
    latestEmailStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    portfolioCompanyId: z.ZodUUID;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodISODateTime;
    userId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type PortfolioContactDefinition = z.infer<typeof PortfolioContactSchemaDefinition>;
export interface PortfolioContactSchemaInput extends z.input<typeof PortfolioContactSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioContact
 * @endpoint GET /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint GET /v1/teams/{teamId}/portfolio
 * @endpoint POST /v1/portfolio-companies/{portfolioCompanyId}/contacts
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}/contacts/{contactId}
 * @usedBySchema PortfolioCompanySchema
 * @contractShape portfolio.contact
 * @contractRole canonical
 */
export declare const PortfolioContactSchema: z.ZodType<PortfolioContactDefinition, PortfolioContactSchemaInput>;
export type PortfolioContact = z.infer<typeof PortfolioContactSchema>;
export {};
//# sourceMappingURL=contact.d.ts.map