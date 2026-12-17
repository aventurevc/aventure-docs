// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultDataRoomStatusSchema } from "./data-room-status.js";
import { VaultRoomIndexNumberingModeSchema } from "./room-index-numbering-mode.js";
import { VaultRoomRoleSchema } from "./room-role.js";
const VaultDataRoomSchemaDefinition = z.object({
    archivedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Caller's resolved role inside this Data Room when known. */
    callerRole: VaultRoomRoleSchema.nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    creatorUserId: z.uuid(),
    description: z.string().nullish(),
    /** Only on room lists filtered by documentId: true if the placement or a live room folder above it is hidden, false otherwise. Independent of Library visibility. */
    documentHiddenInRoom: z.boolean().nullish(),
    /** Only on room lists with placementDocumentId: ABSENT when the document is not placed in this room, PLACED when it is placed and visible, HIDDEN when its placement or a live room folder above it is hidden. A document id that is unknown, deleted, or belongs to another workspace has no live placement here and yields ABSENT on every room. */
    documentPlacement: z.enum(["ABSENT", "PLACED", "HIDDEN"]).nullish(),
    /** Room folder selected for blank signable forms. */
    formTemplateFolderId: z.uuid().nullish(),
    frozenAt: z.iso.datetime({ offset: true }).nullish(),
    id: z.uuid(),
    indexNumberingMode: VaultRoomIndexNumberingModeSchema,
    isTemplate: z.boolean(),
    name: z.string(),
    /** Room folder selected for the manager's private signed forms view. */
    signedFormFolderId: z.uuid().nullish(),
    /** Optional workspace-unique internal reference code for team organization; never alters the share URL (lnk_...) or Data Room URL. */
    slug: z.string().nullish(),
    status: VaultDataRoomStatusSchema,
    templateSourceRoomId: z.uuid().nullish(),
    updatedAt: z.iso.datetime({ offset: true }),
    vaultId: z.uuid(),
});
/**
 * @openapiSchema VaultDataRoom
 * @contractShape vault.data-room
 * @contractRole canonical
 */
export const VaultDataRoomSchema = VaultDataRoomSchemaDefinition;
