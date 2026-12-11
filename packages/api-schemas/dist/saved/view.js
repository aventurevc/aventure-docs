// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
import { SavedResourceFrontmatterSchema } from "./resource-frontmatter.js";
import { SavedViewChangeSchema } from "./view-change.js";
import { SavedViewParamSchema } from "./view-param.js";
const SavedViewSchemaDefinition = z.object({
    /** Latest change in the saved view's number of results; absent when no change was found since the saved view was last edited or first checked */
    change: SavedViewChangeSchema.nullish(),
    /** Saved view creation timestamp */
    createdAt: z.iso.datetime({ offset: true }),
    /** Frontmatter */
    frontmatter: SavedResourceFrontmatterSchema,
    /** Saved view ID */
    id: z.int(),
    /** First records the saved view matched at its last check, at most 12, in the saved view's own order; empty before its first check and after its criteria were edited */
    member: z.array(EntityPersonOwnerSchema).optional(),
    /** Whether the owner is notified when the saved view gains matching records; change it with the saved-view update */
    notifyOnChange: z.boolean().optional(),
    /** Saved view filter and sort parameters */
    param: SavedViewParamSchema,
    /** Saved view update timestamp */
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * Canonical saved-view resource owned by the authenticated app user.
 *
 * @openapiSchema SavedView
 * @contractShape saved.view
 * @contractRole canonical
 */
export const SavedViewSchema = SavedViewSchemaDefinition;
