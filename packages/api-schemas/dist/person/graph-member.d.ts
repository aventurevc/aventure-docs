import { z } from "zod/v4";
declare const PersonGraphMemberSchemaDefinition: z.ZodObject<{
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    personId: z.ZodUUID;
    personImage: z.ZodObject<{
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
    }, z.core.$strip>;
    personName: z.ZodString;
    personSlug: z.ZodString;
    titleName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PersonGraphMemberDefinition = z.infer<typeof PersonGraphMemberSchemaDefinition>;
export interface PersonGraphMemberSchemaInput extends z.input<typeof PersonGraphMemberSchemaDefinition> {
}
/**
 * Short person card with the person's title at the entity
 *
 * @openapiSchema PersonGraphMember
 * @contractShape person.graph-member
 * @contractRole canonical
 */
export declare const PersonGraphMemberSchema: z.ZodType<PersonGraphMemberDefinition, PersonGraphMemberSchemaInput>;
export type PersonGraphMember = z.infer<typeof PersonGraphMemberSchema>;
export {};
