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
const OpenApiPlanBodyStepSchema = z.strictObject({
    stepKey: z.string().min(1),
    fixedField: z
        .array(z.strictObject({ path: z.string().min(1), value: z.string().min(1) }))
        .readonly(),
});
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI plan-body declaration; not direct because it describes operation metadata rather than endpoint payloads
 * @contractShape http.openapi-plan-body
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const OpenApiPlanBodySchema = OpenApiPlanBodyStepSchema.extend({
    anchorPath: z.string().min(1),
});
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI command body requiredness; not direct because it describes generated command requirements rather than endpoint payloads
 * @contractShape http.openapi-required-body-when-present
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export const OpenApiRequiredBodyWhenPresentSchema = z.strictObject({
    anchorPath: OpenApiPlanBodySchema.shape.anchorPath,
    path: z.array(z.string().min(1)).min(1).readonly(),
    step: OpenApiPlanBodyStepSchema.optional(),
});
/** The fixed operands must satisfy the ordinary requirements without assuming a row or a choice. */
export function planBodyOperandMismatch(recipe, body) {
    const fixedField = recipe.step?.fixedField ?? [];
    const fixedPath = new Set(fixedField.map(({ path }) => path));
    if (fixedPath.size !== fixedField.length)
        return "duplicate fixed field";
    for (const { path, value } of fixedField) {
        const field = body.parameter.find(({ name }) => name === path);
        if (field === undefined || path.includes("[]"))
            return `nonaddressable fixed field '${path}'`;
        if ((field.schemaType ?? "string") !== "string" || value.trim() === "")
            return `fixed field '${path}' must supply a nonblank string`;
        if (field.choices !== undefined && !field.choices.includes(value))
            return `fixed field '${path}' supplies a value outside its generated choices`;
    }
    const missing = body.requiredPath.find((path) => !fixedPath.has(path));
    if (missing !== undefined)
        return `missing fixed field for required path '${missing}'`;
    const missingLeaf = recipe.path.find((path) => !body.parameter.some(({ name }) => name === path));
    return missingLeaf === undefined ? undefined : `nonaddressable required leaf '${missingLeaf}'`;
}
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
