import { z } from "zod/v4";
declare const TeamMutationSchemaDefinition: z.ZodObject<{
    aventureBrandingHidden: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    companyLegalName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyLogoHidden: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    companyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyWebsite: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    engagementProfile: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
    }, z.core.$strip>>>;
    ipGeolocationTrackingEnabled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shareSubdomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveyDealSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveyDealType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveySubmittedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    timezone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamMutationDefinition = z.infer<typeof TeamMutationSchemaDefinition>;
export interface TeamMutationSchemaInput extends z.input<typeof TeamMutationSchemaDefinition> {
}
/**
 * @openapiSchema TeamMutation
 * @contractShape team.mutation
 * @contractRole canonical
 */
export declare const TeamMutationSchema: z.ZodType<TeamMutationDefinition, TeamMutationSchemaInput>;
export type TeamMutation = z.infer<typeof TeamMutationSchema>;
export {};
