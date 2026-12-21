// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PublicationFilterSchema } from "./filter.js";
import { PublicationSortOrderSchema } from "./sort-order.js";
const PublicationCaptureSchemaDefinition = z.object({
    /** Filters for the selected Library content. */
    filter: PublicationFilterSchema,
    /** Include a private company if your account has private-record access. */
    includePrivate: z.boolean(),
    /** Company whose Library content to select. */
    ownerEntityId: z.uuid(),
    /** Zero-based page number. Defaults to the first page. */
    page: z.int().min(0),
    /** Number of content rows to select. Defaults to the capture limit. */
    size: z.int().nullish(),
    /** Ordered sort terms, with each field used at most once. Omit for Library order. */
    sort: z.array(PublicationSortOrderSchema),
});
/**
 * Select one page of a company's Library to request screenshot capture.
 *
 * @openapiSchema PublicationCapture
 * @contractShape publication.capture
 * @contractRole canonical
 */
export const PublicationCaptureSchema = PublicationCaptureSchemaDefinition;
