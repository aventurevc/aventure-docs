import { z } from "zod/v4";
/**
 * Filter option mode
 *
 * @openapiSchema EntityFilterOptionMode
 * @contractShape entity.filter-option-mode
 * @contractRole canonical
 */
export declare const EntityFilterOptionModeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FULL_RESULTS: "FULL_RESULTS";
    TOP_RESULTS: "TOP_RESULTS";
}>, z.ZodString]> & {
    enum: {
        FULL_RESULTS: "FULL_RESULTS";
        TOP_RESULTS: "TOP_RESULTS";
    };
};
export type EntityFilterOptionMode = z.infer<typeof EntityFilterOptionModeSchema>;
