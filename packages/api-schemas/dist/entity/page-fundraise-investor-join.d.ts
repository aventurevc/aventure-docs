import { z } from "zod/v4";
declare const PageEntityFundraiseInvestorJoinSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        amountInvested?: number | null | undefined;
        createdAt: string;
        financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
        id: string;
        investor: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        investorName?: string | null | undefined;
        investorSlug?: string | null | undefined;
        leadInvestor: boolean;
        publicSource?: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        } | null | undefined;
        transactionId: string;
        updatedAt: string;
    }, import("./fundraise-investor-join.ts").EntityFundraiseInvestorJoinSchemaInput, z.core.$ZodTypeInternals<{
        amountInvested?: number | null | undefined;
        createdAt: string;
        financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
        id: string;
        investor: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        investorName?: string | null | undefined;
        investorSlug?: string | null | undefined;
        leadInvestor: boolean;
        publicSource?: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        } | null | undefined;
        transactionId: string;
        updatedAt: string;
    }, import("./fundraise-investor-join.ts").EntityFundraiseInvestorJoinSchemaInput>>>>;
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
type PageEntityFundraiseInvestorJoinDefinition = z.infer<typeof PageEntityFundraiseInvestorJoinSchemaDefinition>;
export interface PageEntityFundraiseInvestorJoinSchemaInput extends z.input<typeof PageEntityFundraiseInvestorJoinSchemaDefinition> {
}
/**
 * @openapiSchema PageEntityFundraiseInvestorJoin
 * @contractShape entity.page-fundraise-investor-join
 * @contractRole canonical
 * @ownerModule entity/page-fundraise-investor-join.ts
 */
export declare const PageEntityFundraiseInvestorJoinSchema: z.ZodType<PageEntityFundraiseInvestorJoinDefinition, PageEntityFundraiseInvestorJoinSchemaInput>;
export type PageEntityFundraiseInvestorJoin = z.infer<typeof PageEntityFundraiseInvestorJoinSchema>;
export {};
