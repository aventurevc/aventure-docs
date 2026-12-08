import { z } from "zod/v4";
/**
 * Whether a driver pushes estimated revenue up or down relative to the prior.
 *
 * @openapiSchema RevenueDriverDirection
 * @contractShape revenue.driver-direction
 * @contractRole canonical
 */
export declare const RevenueDriverDirectionSchema: z.ZodEnum<{
    down: "down";
    up: "up";
}>;
export type RevenueDriverDirection = z.infer<typeof RevenueDriverDirectionSchema>;
