import { z } from "zod/v4";
/**
 * Current eligible valuation with its own amount, basis, currency and source date.
 *
 * @openapiSchema EntityValuation
 * @contractShape entity.valuation
 * @contractRole canonical
 */
export declare const EntityValuationSchema: z.ZodObject<{
    amount: z.ZodString;
    asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    basis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        postMoney: "postMoney";
        preMoney: "preMoney";
        reported: "reported";
    }>>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    postMoneyUsd: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    referenceValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    source: z.ZodUnion<readonly [z.ZodEnum<{
        fundraiseRound: "fundraiseRound";
        researchDetail: "researchDetail";
    }>, z.ZodString]> & {
        enum: {
            fundraiseRound: "fundraiseRound";
            researchDetail: "researchDetail";
        };
    };
    sourceRef: z.ZodString;
}, z.core.$strip>;
export interface EntityValuationSchemaInput extends z.input<typeof EntityValuationSchema> {
}
export type EntityValuation = z.infer<typeof EntityValuationSchema>;
