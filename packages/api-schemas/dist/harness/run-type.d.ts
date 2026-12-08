import { z } from "zod/v4";
/**
 * Research run kind: a caller-filed research request or a narrower scheduled run
 *
 * @openapiSchema HarnessRunType
 * @contractShape harness.run-type
 * @contractRole canonical
 */
export declare const HarnessRunTypeSchema: z.ZodEnum<{
    ENRICHMENT: "ENRICHMENT";
    TASK: "TASK";
}>;
export type HarnessRunType = z.infer<typeof HarnessRunTypeSchema>;
