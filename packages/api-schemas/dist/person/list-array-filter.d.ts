import { z } from "zod/v4";
/**
 * Array and range filters for person list endpoints
 *
 * @openapiSchema PersonListArrayFilter
 * @contractShape person.list-array-filter
 * @contractRole canonical
 */
export declare const PersonListArrayFilterSchema: z.ZodObject<{
    amountInvestedRange: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        max?: number | null | undefined;
        min?: number | null | undefined;
    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
        max?: number | null | undefined;
        min?: number | null | undefined;
    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>>;
    amountRaisedRange: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        max?: number | null | undefined;
        min?: number | null | undefined;
    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
        max?: number | null | undefined;
        min?: number | null | undefined;
    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>>;
    entityName: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    investedCompany: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    personTitle: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    round: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    totalInvestmentCount: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        max?: number | null | undefined;
        min?: number | null | undefined;
    }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
        max?: number | null | undefined;
        min?: number | null | undefined;
    }, import("../int/range.ts").IntRangeSchemaInput>>>>>;
    typeRecord: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodEnum<{
        "Business Line": "Business Line";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        Organization: "Organization";
        Product: "Product";
        Service: "Service";
    }>>>>;
}, z.core.$strip>;
export interface PersonListArrayFilterSchemaInput extends z.input<typeof PersonListArrayFilterSchema> {
}
export type PersonListArrayFilter = z.infer<typeof PersonListArrayFilterSchema>;
