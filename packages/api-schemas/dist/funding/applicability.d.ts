import { z } from "zod/v4";
/**
 * Whether financing amounts are recorded, unknown, or inapplicable.
 *
 * @openapiSchema FundingApplicability
 * @contractShape funding.applicability
 * @contractRole canonical
 */
export declare const FundingApplicabilitySchema: z.ZodUnion<readonly [z.ZodEnum<{
    NOT_APPLICABLE: "NOT_APPLICABLE";
    RECORDED: "RECORDED";
    UNKNOWN: "UNKNOWN";
}>, z.ZodString]> & {
    enum: {
        NOT_APPLICABLE: "NOT_APPLICABLE";
        RECORDED: "RECORDED";
        UNKNOWN: "UNKNOWN";
    };
};
export type FundingApplicability = z.infer<typeof FundingApplicabilitySchema>;
