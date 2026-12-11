import { z } from "zod/v4";
declare const PageInvestorPortfolioSectorSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        industry: {
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            name: string;
            registry: string;
        } & {
            bucket?: string | null | undefined;
            classificationId?: number | null | undefined;
            createdAt?: string | null | undefined;
            id: number;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            name: string;
            slug?: string | null | undefined;
            type: string;
            updatedAt?: string | null | undefined;
        };
        recipientCount: number;
    }, import("./portfolio-sector.ts").InvestorPortfolioSectorSchemaInput, z.core.$ZodTypeInternals<{
        industry: {
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            name: string;
            registry: string;
        } & {
            bucket?: string | null | undefined;
            classificationId?: number | null | undefined;
            createdAt?: string | null | undefined;
            id: number;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            name: string;
            slug?: string | null | undefined;
            type: string;
            updatedAt?: string | null | undefined;
        };
        recipientCount: number;
    }, import("./portfolio-sector.ts").InvestorPortfolioSectorSchemaInput>>>>;
    empty: z.ZodOptional<z.ZodBoolean>;
    first: z.ZodOptional<z.ZodBoolean>;
    last: z.ZodOptional<z.ZodBoolean>;
    number: z.ZodOptional<z.ZodInt>;
    numberOfElements: z.ZodOptional<z.ZodInt>;
    pageable: z.ZodOptional<z.ZodObject<{
        offset: z.ZodOptional<z.ZodNumber>;
        paged: z.ZodOptional<z.ZodBoolean>;
        pageNumber: z.ZodOptional<z.ZodInt>;
        pageSize: z.ZodOptional<z.ZodInt>;
        sort: z.ZodOptional<z.ZodObject<{
            empty: z.ZodOptional<z.ZodBoolean>;
            sorted: z.ZodOptional<z.ZodBoolean>;
            unsorted: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        unpaged: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    size: z.ZodOptional<z.ZodInt>;
    sort: z.ZodOptional<z.ZodObject<{
        empty: z.ZodOptional<z.ZodBoolean>;
        sorted: z.ZodOptional<z.ZodBoolean>;
        unsorted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    totalElements: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
type PageInvestorPortfolioSectorDefinition = z.infer<typeof PageInvestorPortfolioSectorSchemaDefinition>;
export interface PageInvestorPortfolioSectorSchemaInput extends z.input<typeof PageInvestorPortfolioSectorSchemaDefinition> {
}
/**
 * @openapiSchema PageInvestorPortfolioSector
 * @contractShape investor.page-portfolio-sector
 * @contractRole canonical
 * @ownerModule investor/page-portfolio-sector.ts
 */
export declare const PageInvestorPortfolioSectorSchema: z.ZodType<PageInvestorPortfolioSectorDefinition, PageInvestorPortfolioSectorSchemaInput>;
export type PageInvestorPortfolioSector = z.infer<typeof PageInvestorPortfolioSectorSchema>;
export {};
