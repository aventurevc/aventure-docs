import { z } from "zod/v4";
/**
 * The nearest earlier and later stated valuations used for the company path.
 *
 * @openapiSchema ValuationCompanyPath
 * @contractShape valuation.company-path
 * @contractRole canonical
 */
export declare const ValuationCompanyPathSchema: z.ZodObject<{
    earlier: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        date: z.ZodString;
        fundraiseTransactionId: z.ZodUUID;
        postMoneyUsd: z.ZodNumber;
    }, z.core.$strip>>>;
    later: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        date: z.ZodString;
        fundraiseTransactionId: z.ZodUUID;
        postMoneyUsd: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export interface ValuationCompanyPathSchemaInput extends z.input<typeof ValuationCompanyPathSchema> {
}
export type ValuationCompanyPath = z.infer<typeof ValuationCompanyPathSchema>;
