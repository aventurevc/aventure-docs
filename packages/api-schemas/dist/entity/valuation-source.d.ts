import { z } from "zod/v4";
/**
 * Where the point came from: a research detail or a funding round.
 *
 * @openapiSchema EntityValuationSource
 * @contractShape entity.valuation-source
 * @contractRole canonical
 */
export declare const EntityValuationSourceSchema: z.ZodUnion<readonly [z.ZodEnum<{
    fundraiseRound: "fundraiseRound";
    researchDetail: "researchDetail";
}>, z.ZodString]> & {
    enum: {
        fundraiseRound: "fundraiseRound";
        researchDetail: "researchDetail";
    };
};
export type EntityValuationSource = z.infer<typeof EntityValuationSourceSchema>;
