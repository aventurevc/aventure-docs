import { z } from "zod/v4";
/**
 * A team option that only some plans include.
 *
 * @openapiSchema TeamEntitlementType
 * @contractShape team.entitlement-type
 * @contractRole canonical
 */
export declare const TeamEntitlementTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    AVENTURE_BRANDING_OPT_OUT: "AVENTURE_BRANDING_OPT_OUT";
}>, z.ZodString]> & {
    enum: {
        AVENTURE_BRANDING_OPT_OUT: "AVENTURE_BRANDING_OPT_OUT";
    };
};
export type TeamEntitlementType = z.infer<typeof TeamEntitlementTypeSchema>;
