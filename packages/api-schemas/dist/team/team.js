// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamEngagementProfileSchema } from "./engagement-profile.js";
import { TeamEntitlementSchema } from "./entitlement.js";
import { TeamMemberRoleSchema } from "./member-role.js";
const TeamSchemaDefinition = z.object({
    /** Monotonic revision bumped on membership or access changes */
    accessRevision: z.number().int(),
    /** True when the team chose to hide aVenture from the pages its visitors see; it takes effect only while entitlement AVENTURE_BRANDING_OPT_OUT is included */
    aventureBrandingHidden: z.boolean().optional(),
    /** Lowercase website host of the team's company, without scheme, path, or www, or null when unset */
    companyDomain: z.string().nullish(),
    /** aVenture entity id of the team's company, or null when its website resolves to no stored record */
    companyEntityId: z.uuid().nullish(),
    /** Legal name the team shows for its company, or null when unset */
    companyLegalName: z.string().max(255).nullish(),
    /** True when the team chose its monogram over its company's logo; applies only while no logo is uploaded */
    companyLogoHidden: z.boolean().optional(),
    /** Brand name the team shows for its company, or null when unset */
    companyName: z.string().max(100).nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    /** Workspace engagement profile describing relationship types, relationship stage, and primary workflows, or null when unset */
    engagementProfile: TeamEngagementProfileSchema.nullish(),
    /** Plan-gated team options and whether the owner's current plan includes each */
    entitlement: z.array(TeamEntitlementSchema).optional(),
    id: z.uuid(),
    /** When true, visitor share views, downloads, file requests, watermarks, NDAs, and guest audit events may record visitor IP addresses and approximate geolocation. */
    ipGeolocationTrackingEnabled: z.boolean().optional(),
    /** Whether the authenticated caller is the team owner */
    isOwner: z.boolean(),
    /** Managed Cloudflare R2 image path of the logo the team shows (for example /logos/abc/xyz.png): its uploaded logo, else its company's square logo unless companyLogoHidden, else null */
    logoPath: z.string().nullish(),
    /** Maximum active members plus pending invitations permitted */
    maxSeats: z.int(),
    /** Effective role of the authenticated caller on this team */
    memberRole: TeamMemberRoleSchema,
    name: z.string(),
    /** Optional unique lowercase DNS label for branded share and file-request portals */
    shareSubdomain: z.string().max(63).nullish(),
    surveyDealSize: z.string().nullish(),
    surveyDealType: z.string().nullish(),
    surveySubmittedAt: z.iso.datetime({ offset: true }).nullish(),
    /** IANA time zone used by team surfaces */
    timezone: z.string().optional(),
});
/**
 * @openapiSchema Team
 * @contractShape team.team
 * @contractRole canonical
 */
export const TeamSchema = TeamSchemaDefinition;
