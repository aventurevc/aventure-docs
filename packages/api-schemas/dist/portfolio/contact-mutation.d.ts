import { z } from "zod/v4";
declare const PortfolioContactMutationSchemaDefinition: z.ZodObject<{
    email: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioContactMutationDefinition = z.infer<typeof PortfolioContactMutationSchemaDefinition>;
export interface PortfolioContactMutationSchemaInput extends z.input<typeof PortfolioContactMutationSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioContactMutation
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}/contacts/{contactId}
 * @contractShape portfolio.contact-mutation
 * @contractRole canonical
 */
export declare const PortfolioContactMutationSchema: z.ZodType<PortfolioContactMutationDefinition, PortfolioContactMutationSchemaInput>;
export type PortfolioContactMutation = z.infer<typeof PortfolioContactMutationSchema>;
export {};
//# sourceMappingURL=contact-mutation.d.ts.map