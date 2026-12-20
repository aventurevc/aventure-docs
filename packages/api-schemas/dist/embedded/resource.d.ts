import { z } from "zod/v4";
declare const EmbeddedResourceSchemaDefinition: z.ZodIntersection<z.ZodType<{
    type: string;
}, import("../content/content.ts").ContentSchemaInput, z.core.$ZodTypeInternals<{
    type: string;
}, import("../content/content.ts").ContentSchemaInput>>, z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    annotations: z.ZodOptional<z.ZodObject<{
        audience: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            assistant: "assistant";
            user: "user";
        }>>>;
        lastModified: z.ZodOptional<z.ZodString>;
        priority: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    resource: z.ZodOptional<z.ZodUnion<readonly [z.ZodType<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        blob?: string | undefined;
        mimeType?: string | undefined;
        uri?: string | undefined;
    }, import("../blob/resource-contents.ts").BlobResourceContentsSchemaInput, z.core.$ZodTypeInternals<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        blob?: string | undefined;
        mimeType?: string | undefined;
        uri?: string | undefined;
    }, import("../blob/resource-contents.ts").BlobResourceContentsSchemaInput>>, z.ZodType<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        mimeType?: string | undefined;
        text?: string | undefined;
        uri?: string | undefined;
    }, import("../text/resource-contents.ts").TextResourceContentsSchemaInput, z.core.$ZodTypeInternals<{
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        mimeType?: string | undefined;
        text?: string | undefined;
        uri?: string | undefined;
    }, import("../text/resource-contents.ts").TextResourceContentsSchemaInput>>]>>;
}, z.core.$strip>>;
type EmbeddedResourceDefinition = z.infer<typeof EmbeddedResourceSchemaDefinition>;
export type EmbeddedResourceSchemaInput = z.input<typeof EmbeddedResourceSchemaDefinition>;
/**
 * @openapiSchema EmbeddedResource
 * @contractShape embedded.resource
 * @contractRole canonical
 * @ownerModule embedded/resource.ts
 */
export declare const EmbeddedResourceSchema: z.ZodType<EmbeddedResourceDefinition, EmbeddedResourceSchemaInput>;
export type EmbeddedResource = z.infer<typeof EmbeddedResourceSchema>;
export {};
