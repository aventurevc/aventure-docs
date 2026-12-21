// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamEngagementProfileSchema } from "./engagement-profile.js";
const TeamMutationSchemaDefinition = z.object({
    /** True hides aVenture from this team's visitors and needs a plan that includes AVENTURE_BRANDING_OPT_OUT (403 otherwise); false shows it and is never refused; null keeps the stored choice; managers and admins */
    aventureBrandingHidden: z.boolean().nullish(),
    /** Legal name the team shows for its company; admins only; needs a company website. It reaches the company record or staff only for a caller with a confirmed email at that domain */
    companyLegalName: z.string().max(255).nullish(),
    /** True shows the team's monogram instead of its company's logo while no logo is uploaded; null keeps the stored choice; managers and admins */
    companyLogoHidden: z.boolean().nullish(),
    /** Brand name the team shows for its company; admins only; needs a company website. It reaches the company record or staff only for a caller with a confirmed email at that domain */
    companyName: z.string().max(100).nullish(),
    /** Website of the team's company, such as linear.app; admins only. Null or blank unlinks the company and clears its names. A website no stored record owns needs companyName; it files a hidden company record only for a caller with a confirmed email at that domain, and a hidden record links only for that caller */
    companyWebsite: z.string().max(2048).nullish(),
    /** Workspace engagement profile describing relationship types, relationship stage, and primary workflows; managers and admins; explicit null clears the profile */
    engagementProfile: TeamEngagementProfileSchema.nullish(),
    /** True enables recording visitor IP addresses and approximate geolocation for this workspace; false disables it; null keeps the stored choice; managers and admins */
    ipGeolocationTrackingEnabled: z.boolean().nullish(),
    /** Team name, with leading and trailing whitespace removed */
    name: z.string().max(200).nullish(),
    /** Optional unique lowercase DNS label (2 to 63 chars) for branded share portals */
    shareSubdomain: z.string().max(63).nullish(),
    surveyDealSize: z.string().max(200).nullish(),
    surveyDealType: z.string().max(200).nullish(),
    /** When the onboarding survey was first submitted; set once */
    surveySubmittedAt: z.iso.datetime({ offset: true }).nullish(),
    /** IANA time zone identifier, such as America/Chicago */
    timezone: z.string().max(64).nullish(),
});
/**
 * @openapiSchema TeamMutation
 * @contractShape team.mutation
 * @contractRole canonical
 */
export const TeamMutationSchema = TeamMutationSchemaDefinition;
