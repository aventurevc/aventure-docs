import { z } from "zod/v4";
declare const TeamCompanyFilterSchemaDefinition: z.ZodObject<{
    emailDomain: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type TeamCompanyFilterDefinition = z.infer<typeof TeamCompanyFilterSchemaDefinition>;
export interface TeamCompanyFilterSchemaInput extends z.input<typeof TeamCompanyFilterSchemaDefinition> {
}
/**
 * Work email hosts to read the published company of, in one stored-records read
 *
 * @openapiSchema TeamCompanyFilter
 * @contractShape team.company-filter
 * @contractRole canonical
 */
export declare const TeamCompanyFilterSchema: z.ZodType<TeamCompanyFilterDefinition, TeamCompanyFilterSchemaInput>;
export type TeamCompanyFilter = z.infer<typeof TeamCompanyFilterSchema>;
export {};
