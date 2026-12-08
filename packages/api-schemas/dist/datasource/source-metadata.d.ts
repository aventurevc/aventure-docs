import { z } from "zod/v4";
/**
 * Details of where a record's field values came from.
 *
 * @openapiSchema DatasourceSourceMetadata
 * @contractShape datasource.source-metadata
 * @contractRole canonical
 */
export declare const DatasourceSourceMetadataSchema: z.ZodObject<{
    changedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    dataSourceUpdatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    pendingApproval: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    sourceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface DatasourceSourceMetadataSchemaInput extends z.input<typeof DatasourceSourceMetadataSchema> {
}
export type DatasourceSourceMetadata = z.infer<typeof DatasourceSourceMetadataSchema>;
