import { z } from "zod/v4";
/**
 * Kind of content a similarity match came from; new kinds may be added.
 *
 * @openapiSchema ContentSourceType
 * @contractShape content.source-type
 * @contractRole canonical
 */
export declare const ContentSourceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type ContentSourceType = z.infer<typeof ContentSourceTypeSchema>;
