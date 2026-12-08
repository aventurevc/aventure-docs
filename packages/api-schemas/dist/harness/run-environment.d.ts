import { z } from "zod/v4";
/**
 * Owning API environment
 *
 * @openapiSchema HarnessRunEnvironment
 * @contractShape harness.run-environment
 * @contractRole canonical
 */
export declare const HarnessRunEnvironmentSchema: z.ZodEnum<{
    development: "development";
    production: "production";
    staging: "staging";
    unassigned: "unassigned";
}>;
export type HarnessRunEnvironment = z.infer<typeof HarnessRunEnvironmentSchema>;
