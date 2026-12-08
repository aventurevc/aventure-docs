import { z } from "zod/v4";
/**
 * Classification tag. Catalog and search responses describe the tag itself; entity classification responses also carry classificationId and the entity's current and primary flags.
 *
 * @openapiSchema EntityTag
 * @contractShape entity.tag
 * @contractRole canonical
 */
export declare const EntityTagSchema: z.ZodIntersection<z.ZodType<{
    isCurrent?: boolean | null | undefined;
    isPrimary?: boolean | null | undefined;
    name: string;
    registry: string;
}, import("../classification/classification.ts").ClassificationSchemaInput, z.core.$ZodTypeInternals<{
    isCurrent?: boolean | null | undefined;
    isPrimary?: boolean | null | undefined;
    name: string;
    registry: string;
}, import("../classification/classification.ts").ClassificationSchemaInput>>, z.ZodObject<{
    bucket: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    classificationId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    id: z.ZodInt;
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    name: z.ZodString;
    slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    type: z.ZodString;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>>;
export type EntityTag = z.infer<typeof EntityTagSchema>;
