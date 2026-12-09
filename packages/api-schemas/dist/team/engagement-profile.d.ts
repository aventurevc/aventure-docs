import { z } from "zod/v4";
/**
 * Structured engagement profile describing the relationship types, relationship stage, and primary workflows a team uses its workspace for.
 *
 * @openapiSchema TeamEngagementProfile
 * @contractShape team.engagement-profile
 * @contractRole canonical
 */
export declare const TeamEngagementProfileSchema: z.ZodObject<{
    relationshipStage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        BOTH: "BOTH";
        CURRENT: "CURRENT";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            BOTH: "BOTH";
            CURRENT: "CURRENT";
            PROSPECTIVE: "PROSPECTIVE";
        };
    }>>;
    relationshipType: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        CLIENT: "CLIENT";
        INVESTOR: "INVESTOR";
        PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
        VENDOR: "VENDOR";
    }>, z.ZodString]> & {
        enum: {
            CLIENT: "CLIENT";
            INVESTOR: "INVESTOR";
            PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
            VENDOR: "VENDOR";
        };
    }>>>;
    workflow: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        COLLECT_DOCUMENTS: "COLLECT_DOCUMENTS";
        COLLECT_FINANCIALS: "COLLECT_FINANCIALS";
        COLLECT_PERFORMANCE_METRICS: "COLLECT_PERFORMANCE_METRICS";
        EXECUTE_CONTRACTS: "EXECUTE_CONTRACTS";
        OTHER: "OTHER";
        SHARE_FINANCIALS: "SHARE_FINANCIALS";
        SHARE_PERFORMANCE_METRICS: "SHARE_PERFORMANCE_METRICS";
    }>, z.ZodString]> & {
        enum: {
            COLLECT_DOCUMENTS: "COLLECT_DOCUMENTS";
            COLLECT_FINANCIALS: "COLLECT_FINANCIALS";
            COLLECT_PERFORMANCE_METRICS: "COLLECT_PERFORMANCE_METRICS";
            EXECUTE_CONTRACTS: "EXECUTE_CONTRACTS";
            OTHER: "OTHER";
            SHARE_FINANCIALS: "SHARE_FINANCIALS";
            SHARE_PERFORMANCE_METRICS: "SHARE_PERFORMANCE_METRICS";
        };
    }>>>;
    workflowOther: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface TeamEngagementProfileSchemaInput extends z.input<typeof TeamEngagementProfileSchema> {
}
export type TeamEngagementProfile = z.infer<typeof TeamEngagementProfileSchema>;
