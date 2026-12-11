import { z } from "zod/v4";
declare const AlertMatchReasonSchemaDefinition: z.ZodObject<{
    matchKind: z.ZodUnion<readonly [z.ZodEnum<{
        COMPETITOR: "COMPETITOR";
        DIRECT: "DIRECT";
        SEMANTIC_SIMILAR: "SEMANTIC_SIMILAR";
    }>, z.ZodString]> & {
        enum: {
            COMPETITOR: "COMPETITOR";
            DIRECT: "DIRECT";
            SEMANTIC_SIMILAR: "SEMANTIC_SIMILAR";
        };
    };
    relationshipType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    seedEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    similarityScore: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
type AlertMatchReasonDefinition = z.infer<typeof AlertMatchReasonSchemaDefinition>;
export interface AlertMatchReasonSchemaInput extends z.input<typeof AlertMatchReasonSchemaDefinition> {
}
/**
 * Structured explanation of why an alert rule matched a subject event.
 *
 * @openapiSchema AlertMatchReason
 * @contractShape alert.match-reason
 * @contractRole canonical
 */
export declare const AlertMatchReasonSchema: z.ZodType<AlertMatchReasonDefinition, AlertMatchReasonSchemaInput>;
export type AlertMatchReason = z.infer<typeof AlertMatchReasonSchema>;
export {};
