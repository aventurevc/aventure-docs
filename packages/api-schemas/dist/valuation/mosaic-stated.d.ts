import { z } from "zod/v4";
/**
 * The reported valuation, with the source's currency and valuation basis.
 *
 * @openapiSchema ValuationMosaicStated
 * @contractShape valuation.mosaic-stated
 * @contractRole canonical
 */
export declare const ValuationMosaicStatedSchema: z.ZodObject<{
    amount: z.ZodNumber;
    basis: z.ZodUnion<readonly [z.ZodEnum<{
        ASSUMED_POST_MONEY: "ASSUMED_POST_MONEY";
        POST_MONEY: "POST_MONEY";
        PRE_MONEY: "PRE_MONEY";
    }>, z.ZodString]> & {
        enum: {
            ASSUMED_POST_MONEY: "ASSUMED_POST_MONEY";
            POST_MONEY: "POST_MONEY";
            PRE_MONEY: "PRE_MONEY";
        };
    };
    currency: z.ZodString;
    isValuationCap: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    postMoneyUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    source: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export interface ValuationMosaicStatedSchemaInput extends z.input<typeof ValuationMosaicStatedSchema> {
}
export type ValuationMosaicStated = z.infer<typeof ValuationMosaicStatedSchema>;
