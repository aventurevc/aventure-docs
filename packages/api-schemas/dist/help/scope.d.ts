import { z } from "zod/v4";
/**
 * Operation scope a help answer may recommend: read-only, write, or all.
 *
 * @openapiSchema HelpScope
 * @contractShape help.scope
 * @contractRole canonical
 */
export declare const HelpScopeSchema: z.ZodEnum<{
    ALL: "ALL";
    READ: "READ";
    WRITE: "WRITE";
}>;
export type HelpScope = z.infer<typeof HelpScopeSchema>;
