import { z } from "zod/v4";
/**
 * A known provider whose endpoint and authentication are fixed.
 *
 * @openapiSchema McpServerPreset
 * @contractShape mcp.server-preset
 * @contractRole canonical
 */
export declare const McpServerPresetSchema: z.ZodUnion<readonly [z.ZodEnum<{
    APOLLO: "APOLLO";
    TREG: "TREG";
}>, z.ZodString]> & {
    enum: {
        APOLLO: "APOLLO";
        TREG: "TREG";
    };
};
export type McpServerPreset = z.infer<typeof McpServerPresetSchema>;
