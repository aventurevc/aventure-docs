// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamCompanySchemaDefinition = z.object({
    /** True when the caller's domain is verified and a team name edit is written to the profile at once: no stored profile exists yet, or the profile is new. Otherwise the edit is kept on the team and sent for verification */
    appliesNameEdit: z.boolean().optional(),
    /** Lowercase website host, without scheme, path, or www */
    domain: z.string().nullish(),
    /** True when the caller's account has a confirmed email at this domain (personal and academic email domains never count) */
    domainVerified: z.boolean().optional(),
    /** aVenture entity id of the company that owns the site, or null when none */
    entityId: z.uuid().nullish(),
    /** Year the company was founded */
    foundedYear: z.int().nullish(),
    /** The company's legal name */
    legalName: z.string().nullish(),
    /** Managed image path of the company's square logo */
    logoPath: z.string().nullish(),
    /** The company's brand name */
    name: z.string().nullish(),
    /** Path of the company's public aVenture profile, or null when it is hidden */
    publicPath: z.string().nullish(),
});
/**
 * The aVenture company profile a website resolves to, for a team to link
 *
 * @openapiSchema TeamCompany
 * @contractShape team.company
 * @contractRole canonical
 */
export const TeamCompanySchema = TeamCompanySchemaDefinition;
