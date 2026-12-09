import { z } from "zod/v4";
/**
 * Kind of control to draw for this filter
 *
 * @openapiSchema EntityFilterControlType
 * @contractShape entity.filter-control-type
 * @contractRole canonical
 */
export declare const EntityFilterControlTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    checkbox: "checkbox";
    currencyRange: "currencyRange";
    dateRange: "dateRange";
    range: "range";
}>, z.ZodString]> & {
    enum: {
        checkbox: "checkbox";
        currencyRange: "currencyRange";
        dateRange: "dateRange";
        range: "range";
    };
};
export type EntityFilterControlType = z.infer<typeof EntityFilterControlTypeSchema>;
