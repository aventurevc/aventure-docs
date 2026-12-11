import { z } from "zod/v4";
declare const PageEmployeeCountSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodObject<{
        asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fact: z.ZodType<{
            asOfDate?: string | null | undefined;
            currentEligible?: boolean | null | undefined;
            dataConfidence?: "high" | "low" | "medium" | null | undefined;
            dateValue?: string | null | undefined;
            decimalValue?: string | null | undefined;
            measurementBasis?: string | null | undefined;
            numericValue?: number | null | undefined;
            referenceValue?: string | null | undefined;
            reportingScope?: string | null | undefined;
            source?: string | null | undefined;
            textValue?: string | null | undefined;
            updatedAt?: string | null | undefined;
            valueType: "date" | "monetary" | "numeric" | "percentage" | "text";
        }, import("../entity/research-fact-value.ts").EntityResearchFactValueSchemaInput, z.core.$ZodTypeInternals<{
            asOfDate?: string | null | undefined;
            currentEligible?: boolean | null | undefined;
            dataConfidence?: "high" | "low" | "medium" | null | undefined;
            dateValue?: string | null | undefined;
            decimalValue?: string | null | undefined;
            measurementBasis?: string | null | undefined;
            numericValue?: number | null | undefined;
            referenceValue?: string | null | undefined;
            reportingScope?: string | null | undefined;
            source?: string | null | undefined;
            textValue?: string | null | undefined;
            updatedAt?: string | null | undefined;
            valueType: "date" | "monetary" | "numeric" | "percentage" | "text";
        }, import("../entity/research-fact-value.ts").EntityResearchFactValueSchemaInput>>;
        id: z.ZodString;
    }, z.core.$strip>>>;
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
type PageEmployeeCountDefinition = z.infer<typeof PageEmployeeCountSchemaDefinition>;
export interface PageEmployeeCountSchemaInput extends z.input<typeof PageEmployeeCountSchemaDefinition> {
}
/**
 * @openapiSchema PageEmployeeCount
 * @contractShape employee.page-count
 * @contractRole canonical
 * @ownerModule employee/page-count.ts
 */
export declare const PageEmployeeCountSchema: z.ZodType<PageEmployeeCountDefinition, PageEmployeeCountSchemaInput>;
export type PageEmployeeCount = z.infer<typeof PageEmployeeCountSchema>;
export {};
