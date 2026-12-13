import { z } from "zod/v4";
/**
 * The person a research run's target page names: id, slug, display name, and the current headline role. Absent when the target is not a person page the caller may read.
 *
 * @openapiSchema HarnessRunSubjectPerson
 * @contractShape harness.run-subject-person
 * @contractRole canonical
 */
export declare const HarnessRunSubjectPersonSchema: z.ZodObject<{
    employerName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    nameDisplay: z.ZodString;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slug: z.ZodString;
}, z.core.$strip>;
export interface HarnessRunSubjectPersonSchemaInput extends z.input<typeof HarnessRunSubjectPersonSchema> {
}
export type HarnessRunSubjectPerson = z.infer<typeof HarnessRunSubjectPersonSchema>;
