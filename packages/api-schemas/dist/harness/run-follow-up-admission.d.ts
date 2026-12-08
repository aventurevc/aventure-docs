import { z } from "zod/v4";
/**
 * Whether the follow-up runs requested when this run last finished have all been filed
 *
 * @openapiSchema HarnessRunFollowUpAdmission
 * @contractShape harness.run-follow-up-admission
 * @contractRole canonical
 */
export declare const HarnessRunFollowUpAdmissionSchema: z.ZodEnum<{
    PENDING: "PENDING";
    REJECTED: "REJECTED";
    SETTLED: "SETTLED";
    UNTRACKED: "UNTRACKED";
}>;
export type HarnessRunFollowUpAdmission = z.infer<typeof HarnessRunFollowUpAdmissionSchema>;
