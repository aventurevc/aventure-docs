import { z } from "zod/v4";
declare const ValuationHistoryPointSchemaDefinition: z.ZodObject<{
    date: z.ZodString;
    fundraiseTransactionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    highUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    kind: z.ZodUnion<readonly [z.ZodEnum<{
        ESTIMATED: "ESTIMATED";
        LISTED: "LISTED";
        MARKET: "MARKET";
        STATED: "STATED";
    }>, z.ZodString]> & {
        enum: {
            ESTIMATED: "ESTIMATED";
            LISTED: "LISTED";
            MARKET: "MARKET";
            STATED: "STATED";
        };
    };
    lowUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    plotDate: z.ZodISODate;
    secondarySale: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    valueText: z.ZodString;
    valueUsd: z.ZodNumber;
}, z.core.$strip>;
type ValuationHistoryPointDefinition = z.infer<typeof ValuationHistoryPointSchemaDefinition>;
export interface ValuationHistoryPointSchemaInput extends z.input<typeof ValuationHistoryPointSchemaDefinition> {
}
/**
 * A company's value on one date, with a range when the value is estimated.
 *
 * @openapiSchema ValuationHistoryPoint
 * @contractShape valuation.history-point
 * @contractRole canonical
 */
export declare const ValuationHistoryPointSchema: z.ZodType<ValuationHistoryPointDefinition, ValuationHistoryPointSchemaInput>;
export type ValuationHistoryPoint = z.infer<typeof ValuationHistoryPointSchema>;
export {};
