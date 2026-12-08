import { z } from "zod/v4";
/**
 * Kind of value this filter property takes in the request body.
 *
 * @openapiSchema EntityFilterRequestValueShape
 * @contractShape entity.filter-request-value-shape
 * @contractRole canonical
 */
export declare const EntityFilterRequestValueShapeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ARRAY: "ARRAY";
    BOOLEAN: "BOOLEAN";
    DECIMAL_RANGE_ARRAY: "DECIMAL_RANGE_ARRAY";
    INTEGER_RANGE_ARRAY: "INTEGER_RANGE_ARRAY";
}>, z.ZodString]> & {
    enum: {
        ARRAY: "ARRAY";
        BOOLEAN: "BOOLEAN";
        DECIMAL_RANGE_ARRAY: "DECIMAL_RANGE_ARRAY";
        INTEGER_RANGE_ARRAY: "INTEGER_RANGE_ARRAY";
    };
};
export type EntityFilterRequestValueShape = z.infer<typeof EntityFilterRequestValueShapeSchema>;
