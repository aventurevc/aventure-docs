// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Public source family for canonical content cards.
 *
 * @openapiSchema PublicationType
 * @contractShape publication.type
 * @contractRole canonical
 */
export const PublicationTypeSchema = z.enum([
    "newsArticle",
    "blogPost",
    "externalSocialPost",
    "repositoryOwner",
    "repository",
    "webSite",
    "webPage",
    "researchPaper",
]);
