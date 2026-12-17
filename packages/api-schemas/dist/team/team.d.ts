import { z } from "zod/v4";
declare const TeamSchemaDefinition: z.ZodObject<{
    accessRevision: z.ZodNumber;
    aventureBrandingHidden: z.ZodOptional<z.ZodBoolean>;
    companyDomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    companyLegalName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    companyLogoHidden: z.ZodOptional<z.ZodBoolean>;
    companyName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodISODateTime;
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
    entitlement: z.ZodOptional<z.ZodArray<z.ZodType<{
        included: boolean;
        type: string;
        upgradeDisplayName?: string | null | undefined;
        upgradeTier?: string | null | undefined;
    }, import("./entitlement.ts").TeamEntitlementSchemaInput, z.core.$ZodTypeInternals<{
        included: boolean;
        type: string;
        upgradeDisplayName?: string | null | undefined;
        upgradeTier?: string | null | undefined;
    }, import("./entitlement.ts").TeamEntitlementSchemaInput>>>>;
    id: z.ZodUUID;
    ipGeolocationTrackingEnabled: z.ZodOptional<z.ZodBoolean>;
    isOwner: z.ZodBoolean;
    logoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxSeats: z.ZodInt;
    memberRole: z.ZodUnion<readonly [z.ZodEnum<{
        ADMIN: "ADMIN";
        MANAGER: "MANAGER";
        MEMBER: "MEMBER";
    }>, z.ZodString]> & {
        enum: {
            ADMIN: "ADMIN";
            MANAGER: "MANAGER";
            MEMBER: "MEMBER";
        };
    };
    name: z.ZodString;
    shareSubdomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveyDealSize: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveyDealType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    surveySubmittedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    timezone: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type TeamDefinition = z.infer<typeof TeamSchemaDefinition>;
export interface TeamSchemaInput extends z.input<typeof TeamSchemaDefinition> {
}
/**
 * @openapiSchema Team
 * @contractShape team.team
 * @contractRole canonical
 */
export declare const TeamSchema: z.ZodType<TeamDefinition, TeamSchemaInput>;
export type Team = z.infer<typeof TeamSchema>;
export {};
