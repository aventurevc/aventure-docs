import { z } from "zod/v4";
declare const PortfolioCompanySchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    contact: z.ZodArray<z.ZodType<{
        createdAt: string;
        email: string;
        id: string;
        isPrimary: boolean;
        latestEmailStatus?: string | null | undefined;
        name: string;
        portfolioCompanyId: string;
        roleTitle?: string | null | undefined;
        updatedAt: string;
        userId?: string | null | undefined;
    }, import("./contact.ts").PortfolioContactSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        email: string;
        id: string;
        isPrimary: boolean;
        latestEmailStatus?: string | null | undefined;
        name: string;
        portfolioCompanyId: string;
        roleTitle?: string | null | undefined;
        updatedAt: string;
        userId?: string | null | undefined;
    }, import("./contact.ts").PortfolioContactSchemaInput>>>;
    createdAt: z.ZodISODateTime;
    entityLogoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entityPublicPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hasBouncedContact: z.ZodBoolean;
    id: z.ZodUUID;
    name: z.ZodString;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ownerUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    revision: z.ZodInt;
    stage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            EXITED: "EXITED";
        };
    };
    teamId: z.ZodUUID;
    updatedAt: z.ZodISODateTime;
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioCompanyDefinition = z.infer<typeof PortfolioCompanySchemaDefinition>;
export interface PortfolioCompanySchemaInput extends z.input<typeof PortfolioCompanySchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompany
 * @endpoint GET /v1/portfolio-companies/{portfolioCompanyId}
 * @endpoint GET /v1/teams/{teamId}/portfolio
 * @endpoint POST /v1/teams/{teamId}/portfolio
 * @endpoint PATCH /v1/portfolio-companies/{portfolioCompanyId}
 * @contractShape portfolio.company
 * @contractRole canonical
 */
export declare const PortfolioCompanySchema: z.ZodType<PortfolioCompanyDefinition, PortfolioCompanySchemaInput>;
export type PortfolioCompany = z.infer<typeof PortfolioCompanySchema>;
export {};
//# sourceMappingURL=company.d.ts.map