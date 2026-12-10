// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityImageSchema } from "../entity/image.js";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
import { EntityTypeSchema } from "../entity/type.js";
import { PersonImageSchema } from "../person/image.js";
/**
 * Entity or person a notification is about: identity, display name, profile path, and image
 *
 * @openapiSchema NotificationSubject
 * @contractShape notification.subject
 * @contractRole canonical
 */
export const NotificationSubjectSchema = z.object({
    /** The entity's display logo; present only when the subject is an entity. */
    entityImage: EntityImageSchema.nullish(),
    /** Display name: brand name for an entity, full name for a person. */
    name: z.string(),
    /** Canonical public profile path on aventure.vc, such as /companies/acme. */
    path: z.string(),
    /** The person's picture; present only when the subject is a person. */
    personImage: PersonImageSchema.nullish(),
    /** The entity or person this notification is about. */
    record: EntityPersonOwnerSchema,
    /** The entity's type; present only when the subject is an entity. */
    typeRecord: EntityTypeSchema.nullish(),
});
