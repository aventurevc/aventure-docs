// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PersonImageSchema } from "./image.js";
const PersonGraphMemberSchemaDefinition = z.object({
    isCurrent: z.boolean().nullish(),
    /** Associated person id */
    personId: z.uuid(),
    /** The person's image fields. */
    personImage: PersonImageSchema,
    /** Person display name */
    personName: z.string(),
    /** Lowercase URL slug that identifies the record. */
    personSlug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255),
    /** Job title text for this role (read-only). */
    titleName: z.string().nullish(),
});
/**
 * Short person card with the person's title at the entity
 *
 * @openapiSchema PersonGraphMember
 * @contractShape person.graph-member
 * @contractRole canonical
 */
export const PersonGraphMemberSchema = PersonGraphMemberSchemaDefinition;
