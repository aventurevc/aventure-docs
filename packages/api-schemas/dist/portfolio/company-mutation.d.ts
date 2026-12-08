import { z } from "zod/v4";
declare const PortfolioCompanyMutationSchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ownerUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    stage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            EXITED: "EXITED";
        };
    }>>;
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioCompanyMutationDefinition = z.infer<typeof PortfolioCompanyMutationSchemaDefinition>;
export interface PortfolioCompanyMutationSchemaInput extends z.input<typeof PortfolioCompanyMutationSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompanyMutation
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}
 * @contractShape portfolio.company-mutation
 * @contractRole canonical
 */
export declare const PortfolioCompanyMutationSchema: z.ZodType<PortfolioCompanyMutationDefinition, PortfolioCompanyMutationSchemaInput>;
export type PortfolioCompanyMutation = z.infer<typeof PortfolioCompanyMutationSchema>;
export {};
//# sourceMappingURL=company-mutation.d.ts.map