import { z } from "zod/v4";
/**
 * Agent framework a research run executes on: the Claude Agent SDK, the Pi agent SDK, the Mistral Vibe app server (only for catalog models that list it), the Muse CLI session server (only for catalog models that list it), or additional harness chassis
 *
 * @openapiSchema HarnessChassis
 * @contractShape harness.chassis
 * @contractRole canonical
 */
export declare const HarnessChassisSchema: z.ZodUnion<readonly [z.ZodEnum<{
    "claude-agent-sdk": "claude-agent-sdk";
    "flat-pipeline": "flat-pipeline";
    "mistral-vibe": "mistral-vibe";
    "muse-code": "muse-code";
    "pi-agent-sdk": "pi-agent-sdk";
}>, z.ZodString]> & {
    enum: {
        "claude-agent-sdk": "claude-agent-sdk";
        "flat-pipeline": "flat-pipeline";
        "mistral-vibe": "mistral-vibe";
        "muse-code": "muse-code";
        "pi-agent-sdk": "pi-agent-sdk";
    };
};
export type HarnessChassis = z.infer<typeof HarnessChassisSchema>;
