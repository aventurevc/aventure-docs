import { z } from "zod/v4";
/**
 * Source-reported standing of a ticker assignment, not the entity's operating or ownership state.
 *
 * @openapiSchema UniqueIdListingStanding
 * @contractShape unique.id-listing-standing
 * @contractRole canonical
 */
export declare const UniqueIdListingStandingSchema: z.ZodUnion<readonly [z.ZodEnum<{
    delisted: "delisted";
    listed: "listed";
    suspended: "suspended";
}>, z.ZodString]> & {
    enum: {
        delisted: "delisted";
        listed: "listed";
        suspended: "suspended";
    };
};
export type UniqueIdListingStanding = z.infer<typeof UniqueIdListingStandingSchema>;
