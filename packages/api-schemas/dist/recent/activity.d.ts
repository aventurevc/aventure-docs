import { z } from "zod/v4";
declare const RecentActivitySchemaDefinition: z.ZodObject<{
    entityImage: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        hasOwnLogo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        isMonogram: z.ZodBoolean;
        logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoSquareHash: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        logoSquareVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        logoVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
    }, z.core.$strip>>>;
    name: z.ZodString;
    path: z.ZodString;
    personImage: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        isMonogram: z.ZodBoolean;
        picture: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        pictureVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
            contentType: string;
            height: number;
            path: string;
            width: number;
        }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
    }, z.core.$strip>>>;
    record: z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>;
    recordedAt: z.ZodISODateTime;
}, z.core.$strip>;
type RecentActivityDefinition = z.infer<typeof RecentActivitySchemaDefinition>;
export interface RecentActivitySchemaInput extends z.input<typeof RecentActivitySchemaDefinition> {
}
/**
 * An entity or person the caller recently opened (Recently Viewed) or enriched (Recently Enriched), newest first.
 *
 * @openapiSchema RecentActivity
 * @contractShape recent.activity
 * @contractRole canonical
 */
export declare const RecentActivitySchema: z.ZodType<RecentActivityDefinition, RecentActivitySchemaInput>;
export type RecentActivity = z.infer<typeof RecentActivitySchema>;
export {};
