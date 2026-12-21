// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityImageSchema } from "../entity/image.js";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
import { PersonImageSchema } from "../person/image.js";
const RecentActivitySchemaDefinition = z.object({
    /** The entity's display logo; present only when the row is an entity. */
    entityImage: EntityImageSchema.nullish(),
    /** Display name: brand or legal name for an entity, full name for a person. */
    name: z.string(),
    /** Canonical public profile path on aventure.vc, such as /companies/acme. */
    path: z.string(),
    /** The person's picture; present only when the row is a person. */
    personImage: PersonImageSchema.nullish(),
    /** The entity or person this row points to. */
    record: EntityPersonOwnerSchema,
    /** When the caller last opened or enriched the record. */
    recordedAt: z.iso.datetime({ offset: true }),
});
/**
 * An entity or person the caller recently opened (Recently Viewed) or enriched (Recently Enriched), newest first.
 *
 * @openapiSchema RecentActivity
 * @contractShape recent.activity
 * @contractRole canonical
 */
export const RecentActivitySchema = RecentActivitySchemaDefinition;
