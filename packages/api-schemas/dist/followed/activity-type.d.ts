import { z } from "zod/v4";
/**
 * Event type of a followed-company activity row: a funding round, an acquisition, or a social post.
 *
 * @openapiSchema FollowedActivityType
 * @contractShape followed.activity-type
 * @contractRole canonical
 */
export declare const FollowedActivityTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACQUISITION: "ACQUISITION";
    FUNDRAISE: "FUNDRAISE";
    SOCIAL: "SOCIAL";
}>, z.ZodString]> & {
    enum: {
        ACQUISITION: "ACQUISITION";
        FUNDRAISE: "FUNDRAISE";
        SOCIAL: "SOCIAL";
    };
};
export type FollowedActivityType = z.infer<typeof FollowedActivityTypeSchema>;
