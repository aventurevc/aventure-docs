import { z } from "zod/v4";
/**
 * Entity or person a notification is about: identity, display name, profile path, and image
 *
 * @openapiSchema NotificationSubject
 * @contractShape notification.subject
 * @contractRole canonical
 */
export declare const NotificationSubjectSchema: z.ZodObject<{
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
    typeRecord: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        "Business Line": "Business Line";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        Organization: "Organization";
        Product: "Product";
        Service: "Service";
    }>>>;
}, z.core.$strip>;
export interface NotificationSubjectSchemaInput extends z.input<typeof NotificationSubjectSchema> {
}
export type NotificationSubject = z.infer<typeof NotificationSubjectSchema>;
