import { z } from "zod/v4";
/**
 * Executor of the accepted research work; independent of its requested scope
 *
 * @openapiSchema HarnessRunExecution
 * @contractShape harness.run-execution
 * @contractRole canonical
 */
export declare const HarnessRunExecutionSchema: z.ZodUnion<readonly [z.ZodEnum<{
    DIRECT: "DIRECT";
    ENGINE: "ENGINE";
}>, z.ZodString]> & {
    enum: {
        DIRECT: "DIRECT";
        ENGINE: "ENGINE";
    };
};
export type HarnessRunExecution = z.infer<typeof HarnessRunExecutionSchema>;
