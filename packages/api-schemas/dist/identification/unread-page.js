// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * A page this lookup needed and could not read. It says nothing about the subject or whom a website belongs to.
 *
 * @openapiSchema IdentificationUnreadPage
 * @contractShape identification.unread-page
 * @contractRole canonical
 */
export const IdentificationUnreadPageSchema = z.object({
    /** Why the page could not be read. */
    detail: z.string(),
    /** When the page can be tried again. An earlier repeat of this lookup meets the same page. */
    retryAt: z.iso.datetime({ offset: true }),
    /** True when the website itself failed or refused for now. False when aVenture's page services brought back no page, which proves nothing about the website. */
    websiteFailed: z.boolean(),
});
