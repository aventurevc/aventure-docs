import { z } from "zod/v4";
/**
 * Owner kind a unique-id type can attach to: entity or person.
 *
 * @openapiSchema UniqueIdOwnerScope
 * @contractShape unique.id-owner-scope
 * @contractRole canonical
 */
export declare const UniqueIdOwnerScopeSchema: z.ZodEnum<{
    entity: "entity";
    person: "person";
}>;
export type UniqueIdOwnerScope = z.infer<typeof UniqueIdOwnerScopeSchema>;
