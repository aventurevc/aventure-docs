// Generated alternate api-schemas support copy from TypeScript source api-schemas/http/openapi-metadata.ts
import { z } from "zod/v4";
/**
 * Mechanical file-only projection: null path segments mean array items, never object keys.
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI file-map boundary metadata; not direct because consumers project schema structure rather than endpoint payloads
 * @contractShape http.openapi-request-body-file-map
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const RequestBodyFileMapSchema = z.object({
    bodyPath: z.string(),
    valueField: z
        .array(z.object({
        path: z.array(z.string().nullable()).readonly(),
        type: z.enum(["object", "array", "string", "number", "integer", "boolean"]),
        nullable: z.boolean(),
    }))
        .readonly(),
});
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI body field requirement; not direct because it is generated command metadata
 * @contractShape http.openapi-body-field-anchor
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const OpenApiBodyFieldAnchorSchema = z.object({
    bodyPath: z.string().min(1),
    anchorPath: z.string().min(1),
    description: z.string().optional(),
});
const OpenApiJsonPointerSchema = z.union([
    z.literal(""),
    z.string().regex(/^(?:\/(?:[^~/]|~[01])*)+$/),
]);
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI readback boundary metadata; not direct because consumers interpret source-owned extension values rather than endpoint payloads
 * @contractShape http.openapi-mutation-readback
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const OpenApiWriteReadbackSchema = z.strictObject({
    readOperationId: z.string().min(1),
    writePointer: OpenApiJsonPointerSchema,
    readPointer: OpenApiJsonPointerSchema,
    readParameter: z.string().min(1).optional(),
    submittedMap: z
        .array(z.strictObject({
        bodyPointer: OpenApiJsonPointerSchema,
        readPointer: OpenApiJsonPointerSchema,
        identityPointer: OpenApiJsonPointerSchema,
    }))
        .min(1)
        .optional(),
    /** Read instead when the mutation response has no parent record at `writePointer`. */
    fallback: z
        .strictObject({
        writePointer: OpenApiJsonPointerSchema,
        readPointer: OpenApiJsonPointerSchema,
        readQueryName: z.string().min(1),
        readQueryValue: z.string().min(1),
    })
        .optional(),
});
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI destructive-effect boundary metadata; not direct because consumers interpret source-owned extension values rather than endpoint payloads
 * @contractShape http.openapi-destructive-effect
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const OpenApiDestructiveEffectSchema = z
    .strictObject({
    recordKind: z.string().min(1),
    removedBodyPointer: OpenApiJsonPointerSchema.refine((pointer) => pointer !== ""),
    survivorBodyPointer: OpenApiJsonPointerSchema.refine((pointer) => pointer !== ""),
})
    .refine(({ removedBodyPointer, survivorBodyPointer }) => removedBodyPointer !== survivorBodyPointer);
/** Keep JSON Pointer segments distinct until the request schema has authorized each segment. */
export function destructiveEffectBodySegments(effect) {
    return [effect.removedBodyPointer, effect.survivorBodyPointer].map((pointer) => pointer
        .slice(1)
        .split("/")
        .map((key) => key.replaceAll("~1", "/").replaceAll("~0", "~")));
}
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI read postcondition metadata; not direct because consumers interpret source-owned extension values rather than endpoint payloads
 * @contractShape http.openapi-read-postcondition
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const OpenApiReadPostconditionSchema = z.strictObject({
    readPointer: OpenApiJsonPointerSchema,
    equals: z.boolean(),
    omittedIn: z.literal("public"),
});
