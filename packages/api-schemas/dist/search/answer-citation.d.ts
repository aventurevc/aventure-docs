import { z } from "zod/v4";
declare const SearchAnswerCitationSchemaDefinition: z.ZodObject<{
    entityId: z.ZodUUID;
    source: z.ZodUnion<readonly [z.ZodEnum<{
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
    sourceId: z.ZodString;
}, z.core.$strip>;
type SearchAnswerCitationDefinition = z.infer<typeof SearchAnswerCitationSchemaDefinition>;
export interface SearchAnswerCitationSchemaInput extends z.input<typeof SearchAnswerCitationSchemaDefinition> {
}
/**
 * One piece of evidence an answer cites, by its owning record.
 *
 * @openapiSchema SearchAnswerCitation
 * @contractShape search.answer-citation
 * @contractRole canonical
 */
export declare const SearchAnswerCitationSchema: z.ZodType<SearchAnswerCitationDefinition, SearchAnswerCitationSchemaInput>;
export type SearchAnswerCitation = z.infer<typeof SearchAnswerCitationSchema>;
export {};
