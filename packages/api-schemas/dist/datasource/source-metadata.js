// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Details of where a record's field values came from.
 *
 * @openapiSchema DatasourceSourceMetadata
 * @contractShape datasource.source-metadata
 * @contractRole canonical
 */
export const DatasourceSourceMetadataSchema = z.object({
    changedAt: z.iso.datetime({ offset: true }).nullish(),
    dataSourceUpdatedAt: z.iso.datetime({ offset: true }).nullish(),
    pendingApproval: z.int().nullish(),
    sourceId: z.string().nullish(),
    status: z.string().nullish(),
});
