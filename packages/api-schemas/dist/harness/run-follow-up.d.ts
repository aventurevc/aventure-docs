import { z } from "zod/v4";
/**
 * Follow-up runs this run started, and whether all of them have been filed
 *
 * @openapiSchema HarnessRunFollowUp
 * @contractShape harness.run-follow-up
 * @contractRole canonical
 */
export declare const HarnessRunFollowUpSchema: z.ZodObject<{
    admission: z.ZodEnum<{
        PENDING: "PENDING";
        REJECTED: "REJECTED";
        SETTLED: "SETTLED";
        UNTRACKED: "UNTRACKED";
    }>;
    hasMore: z.ZodBoolean;
    runId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
export interface HarnessRunFollowUpSchemaInput extends z.input<typeof HarnessRunFollowUpSchema> {
}
export type HarnessRunFollowUp = z.infer<typeof HarnessRunFollowUpSchema>;
