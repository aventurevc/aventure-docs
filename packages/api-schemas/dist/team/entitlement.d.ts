import { z } from "zod/v4";
declare const TeamEntitlementSchemaDefinition: z.ZodObject<{
    included: z.ZodBoolean;
    type: z.ZodUnion<readonly [z.ZodEnum<{
        AVENTURE_BRANDING_OPT_OUT: "AVENTURE_BRANDING_OPT_OUT";
    }>, z.ZodString]> & {
        enum: {
            AVENTURE_BRANDING_OPT_OUT: "AVENTURE_BRANDING_OPT_OUT";
        };
    };
    upgradeDisplayName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    upgradeTier: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ESSENTIAL: "ESSENTIAL";
        PLUS: "PLUS";
        PRO: "PRO";
        STARTUPS: "STARTUPS";
        UNLIMITED: "UNLIMITED";
    }>, z.ZodString]> & {
        enum: {
            ESSENTIAL: "ESSENTIAL";
            PLUS: "PLUS";
            PRO: "PRO";
            STARTUPS: "STARTUPS";
            UNLIMITED: "UNLIMITED";
        };
    }>>;
}, z.core.$strip>;
type TeamEntitlementDefinition = z.infer<typeof TeamEntitlementSchemaDefinition>;
export interface TeamEntitlementSchemaInput extends z.input<typeof TeamEntitlementSchemaDefinition> {
}
/**
 * One plan-gated team option and whether the owner's current plan includes it.
 *
 * @openapiSchema TeamEntitlement
 * @contractShape team.entitlement
 * @contractRole canonical
 */
export declare const TeamEntitlementSchema: z.ZodType<TeamEntitlementDefinition, TeamEntitlementSchemaInput>;
export type TeamEntitlement = z.infer<typeof TeamEntitlementSchema>;
export {};
