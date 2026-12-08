import { z } from "zod/v4";
/**
 * Public directory page whose filtered view is shared.
 *
 * @openapiSchema SharedDirectoryType
 * @contractShape shared.directory-type
 * @contractRole canonical
 */
export declare const SharedDirectoryTypeSchema: z.ZodEnum<{
    companies: "companies";
    investors: "investors";
    people: "people";
}>;
export type SharedDirectoryType = z.infer<typeof SharedDirectoryTypeSchema>;
