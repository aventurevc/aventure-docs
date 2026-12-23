import { z } from "zod/v4";
/**
 * Mechanical file-only projection: null path segments mean array items, never object keys.
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI file-map boundary metadata; not direct because consumers project schema structure rather than endpoint payloads
 * @contractShape http.openapi-request-body-file-map
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const RequestBodyFileMapSchema: z.ZodObject<{
    bodyPath: z.ZodString;
    valueField: z.ZodReadonly<z.ZodArray<z.ZodObject<{
        path: z.ZodReadonly<z.ZodArray<z.ZodNullable<z.ZodString>>>;
        type: z.ZodEnum<{
            array: "array";
            boolean: "boolean";
            integer: "integer";
            number: "number";
            object: "object";
            string: "string";
        }>;
        nullable: z.ZodBoolean;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type RequestBodyFileMap = z.infer<typeof RequestBodyFileMapSchema>;
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI body field requirement; not direct because it is generated command metadata
 * @contractShape http.openapi-body-field-anchor
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const OpenApiBodyFieldAnchorSchema: z.ZodObject<{
    bodyPath: z.ZodString;
    anchorPath: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type OpenApiBodyFieldAnchor = z.infer<typeof OpenApiBodyFieldAnchorSchema>;
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI plan-body declaration; not direct because it describes operation metadata rather than endpoint payloads
 * @contractShape http.openapi-plan-body
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const OpenApiPlanBodySchema: z.ZodObject<{
    stepKey: z.ZodString;
    fixedField: z.ZodReadonly<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        value: z.ZodString;
    }, z.core.$strict>>>;
    anchorPath: z.ZodString;
}, z.core.$strict>;
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI command body requiredness; not direct because it describes generated command requirements rather than endpoint payloads
 * @contractShape http.openapi-required-body-when-present
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const OpenApiRequiredBodyWhenPresentSchema: z.ZodObject<{
    anchorPath: z.ZodString;
    path: z.ZodReadonly<z.ZodArray<z.ZodString>>;
    step: z.ZodOptional<z.ZodObject<{
        stepKey: z.ZodString;
        fixedField: z.ZodReadonly<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            value: z.ZodString;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type OpenApiRequiredBodyWhenPresent = z.infer<typeof OpenApiRequiredBodyWhenPresentSchema>;
/** The fixed operands must satisfy the ordinary requirements without assuming a row or a choice. */
export declare function planBodyOperandMismatch(recipe: OpenApiRequiredBodyWhenPresent, body: {
    readonly requiredPath: readonly string[];
    readonly parameter: readonly {
        readonly name: string;
        readonly schemaType?: string | undefined;
        readonly choices?: readonly string[] | undefined;
    }[];
}): string | undefined;
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI readback boundary metadata; not direct because consumers interpret source-owned extension values rather than endpoint payloads
 * @contractShape http.openapi-mutation-readback
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const OpenApiWriteReadbackSchema: z.ZodObject<{
    readOperationId: z.ZodString;
    writePointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
    readPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
    readParameter: z.ZodOptional<z.ZodString>;
    submittedMap: z.ZodOptional<z.ZodArray<z.ZodObject<{
        bodyPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
        readPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
        identityPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
    }, z.core.$strict>>>;
    fallback: z.ZodOptional<z.ZodObject<{
        writePointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
        readPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
        readQueryName: z.ZodString;
        readQueryValue: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type OpenApiWriteReadback = z.infer<typeof OpenApiWriteReadbackSchema>;
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI destructive-effect boundary metadata; not direct because consumers interpret source-owned extension values rather than endpoint payloads
 * @contractShape http.openapi-destructive-effect
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const OpenApiDestructiveEffectSchema: z.ZodObject<{
    recordKind: z.ZodString;
    removedBodyPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
    survivorBodyPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
}, z.core.$strict>;
export type OpenApiDestructiveEffect = z.infer<typeof OpenApiDestructiveEffectSchema>;
/** Keep JSON Pointer segments distinct until the request schema has authorized each segment. */
export declare function destructiveEffectBodySegments(effect: OpenApiDestructiveEffect): readonly (readonly string[])[];
/**
 * @usedByEndpoint none:external-root
 * @shared primitive:multi OpenAPI read postcondition metadata; not direct because consumers interpret source-owned extension values rather than endpoint payloads
 * @contractShape http.openapi-read-postcondition
 * @contractRole canonical
 * @ownerModule http/openapi-metadata.ts
 */
export declare const OpenApiReadPostconditionSchema: z.ZodObject<{
    readPointer: z.ZodUnion<readonly [z.ZodLiteral<"">, z.ZodString]>;
    equals: z.ZodBoolean;
    omittedIn: z.ZodLiteral<"public">;
}, z.core.$strict>;
export type OpenApiReadPostcondition = z.infer<typeof OpenApiReadPostconditionSchema>;
