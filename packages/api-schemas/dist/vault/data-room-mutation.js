// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultRoomIndexNumberingModeSchema } from "./room-index-numbering-mode.js";
const VaultDataRoomMutationSchemaDefinition = z.object({
    /** Copy active member grants when instantiating from a template */
    copyMemberGrant: z.boolean().nullish(),
    /** Copy visitor-group permissions when instantiating from a template */
    copyVisitorGroupPermission: z.boolean().nullish(),
    /** Optional Data Room description up to 4000 characters */
    description: z.string().max(4000).nullish(),
    /** Select a live room folder for blank forms on PATCH in development or staging. Null clears the selection. */
    formTemplateFolderId: z.uuid().nullish(),
    /** Index numbering strategy; defaults to HIERARCHICAL */
    indexNumberingMode: VaultRoomIndexNumberingModeSchema.nullish(),
    /** Set true to create a new default room folder for each unassigned role. Existing assignments are kept. Available in development and staging only. */
    initializeFormFolders: z.boolean().nullish(),
    /** Whether this room acts as a reusable template */
    isTemplate: z.boolean().nullish(),
    /** Data room name, 1 to 255 characters; required on creation */
    name: z.string().max(255).nullish(),
    /** Select a live room folder for signed forms on PATCH in development or staging. It must differ from the blank forms folder. Null clears the selection. */
    signedFormFolderId: z.uuid().nullish(),
    /** Optional workspace-unique internal reference code (1 to 120 characters) for team organization; never alters the share URL (lnk_...) or Data Room URL. */
    slug: z.string().max(120).nullish(),
    /** Template room UUID to clone when creating from a template */
    templateSourceRoomId: z.uuid().nullish(),
});
/**
 * @openapiSchema VaultDataRoomMutation
 * @contractShape vault.data-room-mutation
 * @contractRole canonical
 */
export const VaultDataRoomMutationSchema = VaultDataRoomMutationSchemaDefinition;
