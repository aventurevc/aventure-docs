import { z } from "zod/v4";
declare const ResourceLinkSchemaDefinition: z.ZodIntersection<z.ZodType<{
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
    description: z.ZodOptional<z.ZodString>;
    mimeType: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodNumber>;
    title: z.ZodOptional<z.ZodString>;
    uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
type ResourceLinkDefinition = z.infer<typeof ResourceLinkSchemaDefinition>;
export type ResourceLinkSchemaInput = z.input<typeof ResourceLinkSchemaDefinition>;
/**
 * @openapiSchema ResourceLink
 * @contractShape resource.link
 * @contractRole canonical
 * @ownerModule resource/link.ts
 */
export declare const ResourceLinkSchema: z.ZodType<ResourceLinkDefinition, ResourceLinkSchemaInput>;
export type ResourceLink = z.infer<typeof ResourceLinkSchema>;
export {};
