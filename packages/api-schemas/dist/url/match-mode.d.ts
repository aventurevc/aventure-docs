import { z } from "zod/v4";
/**
 * URL matching mode for URL-backed filters and duplicate checks.
 *
 * @openapiSchema UrlMatchMode
 * @contractShape url.match-mode
 * @contractRole canonical
 */
export declare const UrlMatchModeSchema: z.ZodEnum<{
    domain: "domain";
    hostPath: "hostPath";
}>;
export type UrlMatchMode = z.infer<typeof UrlMatchModeSchema>;
