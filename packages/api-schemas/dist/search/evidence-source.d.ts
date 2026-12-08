import { z } from "zod/v4";
/**
 * Owner of search evidence: `entityRecord` is the entity's structured record, `researchSnippet` an entity research snippet, `newsArticle` a news article linked to the entity; `personRecord` a person linked to the entity; `fundraiseTransaction` a recorded investment round with investor attribution; `webProfile` a web page on a site the entity owns.
 *
 * @openapiSchema SearchEvidenceSource
 * @contractShape search.evidence-source
 * @contractRole canonical
 */
export declare const SearchEvidenceSourceSchema: z.ZodUnion<readonly [z.ZodEnum<{
    entityRecord: "entityRecord";
    fundraiseTransaction: "fundraiseTransaction";
    newsArticle: "newsArticle";
    personRecord: "personRecord";
    researchSnippet: "researchSnippet";
    webProfile: "webProfile";
}>, z.ZodString]> & {
    enum: {
        entityRecord: "entityRecord";
        fundraiseTransaction: "fundraiseTransaction";
        newsArticle: "newsArticle";
        personRecord: "personRecord";
        researchSnippet: "researchSnippet";
        webProfile: "webProfile";
    };
};
export type SearchEvidenceSource = z.infer<typeof SearchEvidenceSourceSchema>;
