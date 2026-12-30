import { z } from "zod/v4";
/**
 * What a lookup's source is, so a client names it while it loads: a news article, a LinkedIn or X post, a supplied profile, or the caller's own captured document named in the request body. An unknown future kind reads as a generic source.
 *
 * @openapiSchema LookupSourceKind
 * @contractShape lookup.source-kind
 * @contractRole canonical
 */
export declare const LookupSourceKindSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ARTICLE: "ARTICLE";
    DOCUMENT: "DOCUMENT";
    POST: "POST";
    PROFILE: "PROFILE";
}>, z.ZodString]> & {
    enum: {
        ARTICLE: "ARTICLE";
        DOCUMENT: "DOCUMENT";
        POST: "POST";
        PROFILE: "PROFILE";
    };
};
export type LookupSourceKind = z.infer<typeof LookupSourceKindSchema>;
