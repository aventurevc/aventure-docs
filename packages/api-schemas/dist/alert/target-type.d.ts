import { z } from "zod/v4";
/**
 * Kind of subject an alert rule watches: one entity, a saved list, a saved view, or an ad-hoc query.
 *
 * @openapiSchema AlertTargetType
 * @contractShape alert.target-type
 * @contractRole canonical
 */
export declare const AlertTargetTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ENTITY: "ENTITY";
    QUERY: "QUERY";
    SAVED_LIST: "SAVED_LIST";
    SAVED_VIEW: "SAVED_VIEW";
}>, z.ZodString]> & {
    enum: {
        ENTITY: "ENTITY";
        QUERY: "QUERY";
        SAVED_LIST: "SAVED_LIST";
        SAVED_VIEW: "SAVED_VIEW";
    };
};
export type AlertTargetType = z.infer<typeof AlertTargetTypeSchema>;
