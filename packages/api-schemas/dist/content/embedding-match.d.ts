import { z } from "zod/v4";
/**
 * Why content matched a meaning-based (semantic) search.
 *
 * @openapiSchema ContentEmbeddingMatch
 * @contractShape content.embedding-match
 * @contractRole canonical
 */
export declare const ContentEmbeddingMatchSchema: z.ZodObject<{
    computedAt: z.ZodISODateTime;
    cosineDistance: z.ZodNumber;
    cosineScore: z.ZodNumber;
    modelVersion: z.ZodString;
    rank: z.ZodInt;
    sourceHash: z.ZodString;
    sourceId: z.ZodString;
    sourceType: z.ZodUnion<readonly [z.ZodEnum<{
        agentHelpDoc: "agentHelpDoc";
        blogPost: "blogPost";
        classificationCode: "classificationCode";
        classificationTag: "classificationTag";
        entity: "entity";
        newsArticle: "newsArticle";
        person: "person";
        product: "product";
        researchSnippet: "researchSnippet";
        service: "service";
        sourceDocument: "sourceDocument";
        text: "text";
    }>, z.ZodString]> & {
        enum: {
            agentHelpDoc: "agentHelpDoc";
            blogPost: "blogPost";
            classificationCode: "classificationCode";
            classificationTag: "classificationTag";
            entity: "entity";
            newsArticle: "newsArticle";
            person: "person";
            product: "product";
            researchSnippet: "researchSnippet";
            service: "service";
            sourceDocument: "sourceDocument";
            text: "text";
        };
    };
}, z.core.$strip>;
export interface ContentEmbeddingMatchSchemaInput extends z.input<typeof ContentEmbeddingMatchSchema> {
}
export type ContentEmbeddingMatch = z.infer<typeof ContentEmbeddingMatchSchema>;
