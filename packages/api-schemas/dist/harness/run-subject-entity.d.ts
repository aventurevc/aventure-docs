import { z } from "zod/v4";
/**
 * The profile a research run's target resolves to: id, slug, brand name, square logo, and public page URL. A hidden or unpublished profile is named only to a caller with private-visibility authority and has no public page URL.
 *
 * @openapiSchema HarnessRunSubjectEntity
 * @contractShape harness.run-subject-entity
 * @contractRole canonical
 */
export declare const HarnessRunSubjectEntitySchema: z.ZodObject<{
    id: z.ZodUUID;
    logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    nameBrand: z.ZodString;
    publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slug: z.ZodString;
}, z.core.$strip>;
export interface HarnessRunSubjectEntitySchemaInput extends z.input<typeof HarnessRunSubjectEntitySchema> {
}
export type HarnessRunSubjectEntity = z.infer<typeof HarnessRunSubjectEntitySchema>;
