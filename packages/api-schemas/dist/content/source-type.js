// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContentSourceTypeSchemaKnownMembers = z.enum([
    "entity",
    "person",
    "newsArticle",
    "blogPost",
    "text",
    "classificationTag",
    "classificationCode",
    "product",
    "service",
    "agentHelpDoc",
    "researchSnippet",
    "sourceDocument",
]);
/**
 * Kind of content a similarity match came from; new kinds may be added.
 *
 * @openapiSchema ContentSourceType
 * @contractShape content.source-type
 * @contractRole canonical
 */
export const ContentSourceTypeSchema = Object.assign(z.union([ContentSourceTypeSchemaKnownMembers, z.string()]), { enum: ContentSourceTypeSchemaKnownMembers.enum });
