// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDataRoomDuplicateMutationSchemaDefinition = z.object({
    /** Whether active member grants are copied into the duplicate */
    copyMemberGrant: z.boolean().nullish(),
    /** Whether visitor-group permissions are copied into the duplicate */
    copyVisitorGroupPermission: z.boolean().nullish(),
    /** Optional description override for the duplicated room */
    description: z.string().max(4000).nullish(),
    /** Whether the duplicated room is marked as a template */
    isTemplate: z.boolean().nullish(),
    /** Name for the duplicated room; defaults to '<source> (Copy)' */
    name: z.string().max(255).nullish(),
    /** Optional workspace-unique internal reference code for team organization on the duplicated room; never alters the share URL (lnk_...) or Data Room URL. */
    slug: z.string().max(120).nullish(),
});
/**
 * @openapiSchema VaultDataRoomDuplicateMutation
 * @contractShape vault.data-room-duplicate-mutation
 * @contractRole canonical
 */
export const VaultDataRoomDuplicateMutationSchema = VaultDataRoomDuplicateMutationSchemaDefinition;
