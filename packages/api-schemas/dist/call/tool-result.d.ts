import { z } from "zod/v4";
declare const CallToolResultSchemaDefinition: z.ZodObject<{
    _meta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>>;
    content: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodType<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }, z.core.$ZodTypeInternals<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }>>, z.ZodType<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        resource?: {
            _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
            blob?: string | undefined;
            mimeType?: string | undefined;
            uri?: string | undefined;
        } | {
            _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
            mimeType?: string | undefined;
            text?: string | undefined;
            uri?: string | undefined;
        } | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        resource?: import("../blob/resource-contents.ts").BlobResourceContentsSchemaInput | import("../text/resource-contents.ts").TextResourceContentsSchemaInput | undefined;
    }, z.core.$ZodTypeInternals<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        resource?: {
            _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
            blob?: string | undefined;
            mimeType?: string | undefined;
            uri?: string | undefined;
        } | {
            _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
            mimeType?: string | undefined;
            text?: string | undefined;
            uri?: string | undefined;
        } | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        resource?: import("../blob/resource-contents.ts").BlobResourceContentsSchemaInput | import("../text/resource-contents.ts").TextResourceContentsSchemaInput | undefined;
    }>>, z.ZodType<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }, z.core.$ZodTypeInternals<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        data?: string | undefined;
        mimeType?: string | undefined;
    }>>, z.ZodType<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        description?: string | undefined;
        mimeType?: string | undefined;
        name?: string | undefined;
        size?: number | undefined;
        title?: string | undefined;
        uri?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        description?: string | undefined;
        mimeType?: string | undefined;
        name?: string | undefined;
        size?: number | undefined;
        title?: string | undefined;
        uri?: string | undefined;
    }, z.core.$ZodTypeInternals<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        description?: string | undefined;
        mimeType?: string | undefined;
        name?: string | undefined;
        size?: number | undefined;
        title?: string | undefined;
        uri?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        description?: string | undefined;
        mimeType?: string | undefined;
        name?: string | undefined;
        size?: number | undefined;
        title?: string | undefined;
        uri?: string | undefined;
    }>>, z.ZodType<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        text?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        text?: string | undefined;
    }, z.core.$ZodTypeInternals<{
        type: string;
    } & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        text?: string | undefined;
    }, import("../content/content.ts").ContentSchemaInput & {
        _meta?: Record<string, import("../http/json-value.ts").JsonValue> | undefined;
        annotations?: {
            audience?: ("assistant" | "user")[] | undefined;
            lastModified?: string | undefined;
            priority?: number | undefined;
        } | undefined;
        text?: string | undefined;
    }>>]>>>;
    isError: z.ZodOptional<z.ZodBoolean>;
    structuredContent: z.ZodOptional<z.ZodType<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue, z.core.$ZodTypeInternals<import("../http/json-value.ts").JsonValue, import("../http/json-value.ts").JsonValue>>>;
}, z.core.$strip>;
type CallToolResultDefinition = z.infer<typeof CallToolResultSchemaDefinition>;
export interface CallToolResultSchemaInput extends z.input<typeof CallToolResultSchemaDefinition> {
}
/**
 * @openapiSchema CallToolResult
 * @contractShape call.tool-result
 * @contractRole canonical
 * @ownerModule call/tool-result.ts
 */
export declare const CallToolResultSchema: z.ZodType<CallToolResultDefinition, CallToolResultSchemaInput>;
export type CallToolResult = z.infer<typeof CallToolResultSchema>;
export {};
