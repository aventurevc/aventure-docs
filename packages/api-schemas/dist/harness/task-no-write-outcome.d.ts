import { z } from "zod/v4";
/**
 * NO_LEADS: the source held no accepted lead and the run attempted no write. ALREADY_PRESENT: each accepted lead is already present, proved by its owning read or a required create answering 409; the run committed no mutation. UNRESOLVED: a lead's identity stayed unresolved after a committed lookup read, with a stated reason. STILL_OPERATING: a source-backed investigation disproved suspected closure without committing research-data mutations. DISTINCT_PERSON_PAIR: retained sources positively identify both accepted person records as different people; the merge run made no research-data change.
 *
 * @openapiSchema HarnessTaskNoWriteOutcome
 * @contractShape harness.task-no-write-outcome
 * @contractRole canonical
 */
export declare const HarnessTaskNoWriteOutcomeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ALREADY_PRESENT: "ALREADY_PRESENT";
    DISTINCT_PERSON_PAIR: "DISTINCT_PERSON_PAIR";
    NO_LEADS: "NO_LEADS";
    STILL_OPERATING: "STILL_OPERATING";
    UNRESOLVED: "UNRESOLVED";
}>, z.ZodString]> & {
    enum: {
        ALREADY_PRESENT: "ALREADY_PRESENT";
        DISTINCT_PERSON_PAIR: "DISTINCT_PERSON_PAIR";
        NO_LEADS: "NO_LEADS";
        STILL_OPERATING: "STILL_OPERATING";
        UNRESOLVED: "UNRESOLVED";
    };
};
export type HarnessTaskNoWriteOutcome = z.infer<typeof HarnessTaskNoWriteOutcomeSchema>;
