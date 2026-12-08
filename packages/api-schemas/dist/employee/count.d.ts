import { z } from "zod/v4";
/**
 * Employee-count time-series point for an entity
 *
 * @openapiSchema EmployeeCount
 * @contractShape employee.count
 * @contractRole canonical
 */
export declare const EmployeeCountSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface EmployeeCountSchemaInput extends z.input<typeof EmployeeCountSchema> {
}
export type EmployeeCount = z.infer<typeof EmployeeCountSchema>;
