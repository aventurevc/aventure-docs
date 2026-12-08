import { z } from "zod/v4";
/**
 * Where a sourced claim appears in the written output.
 *
 * @openapiSchema WriterClaimSurface
 * @contractShape writer.claim-surface
 * @contractRole canonical
 */
export declare const WriterClaimSurfaceSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BOTH: "BOTH";
    ENTITY_TEXT: "ENTITY_TEXT";
    RESEARCH_SNIPPET: "RESEARCH_SNIPPET";
}>, z.ZodString]> & {
    enum: {
        BOTH: "BOTH";
        ENTITY_TEXT: "ENTITY_TEXT";
        RESEARCH_SNIPPET: "RESEARCH_SNIPPET";
    };
};
export type WriterClaimSurface = z.infer<typeof WriterClaimSurfaceSchema>;
