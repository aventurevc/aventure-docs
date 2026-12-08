import { z } from "zod/v4";
declare const ResearchAllowanceSchemaDefinition: z.ZodObject<{
    access: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ADDITIONAL_USAGE: "ADDITIONAL_USAGE";
        BILLING_BLOCKED: "BILLING_BLOCKED";
        EXHAUSTED: "EXHAUSTED";
        INCLUDED: "INCLUDED";
        PLAN_REQUIRED: "PLAN_REQUIRED";
    }>, z.ZodString]> & {
        enum: {
            ADDITIONAL_USAGE: "ADDITIONAL_USAGE";
            BILLING_BLOCKED: "BILLING_BLOCKED";
            EXHAUSTED: "EXHAUSTED";
            INCLUDED: "INCLUDED";
            PLAN_REQUIRED: "PLAN_REQUIRED";
        };
    }>>;
    limit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    remaining: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    resetAt: z.ZodISODateTime;
    used: z.ZodInt;
}, z.core.$strip>;
type ResearchAllowanceDefinition = z.infer<typeof ResearchAllowanceSchemaDefinition>;
export interface ResearchAllowanceSchemaInput extends z.input<typeof ResearchAllowanceSchemaDefinition> {
}
/**
 * Usage allowance for one meter in its accounting period
 *
 * @openapiSchema ResearchAllowance
 * @contractShape research.allowance
 * @contractRole canonical
 */
export declare const ResearchAllowanceSchema: z.ZodType<ResearchAllowanceDefinition, ResearchAllowanceSchemaInput>;
export type ResearchAllowance = z.infer<typeof ResearchAllowanceSchema>;
export {};
