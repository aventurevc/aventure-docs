import { z } from "zod/v4";
declare const ContactSchemaDefinition: z.ZodObject<{
    clerkUserId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    emailConfirmationRequired: z.ZodOptional<z.ZodBoolean>;
    emailConfirmed: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    id: z.ZodString;
    nameFirst: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    nameFull: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    nameLast: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    nameNickname: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    rbacPermission: z.ZodArray<z.ZodString>;
    rbacRole: z.ZodArray<z.ZodString>;
    role: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    socialLinkedinUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    socialXTwitterUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    userPhotoUploadPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    userTimezone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    userType: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type ContactDefinition = z.infer<typeof ContactSchemaDefinition>;
export interface ContactSchemaInput extends z.input<typeof ContactSchemaDefinition> {
}
/**
 * Canonical read projection of an app user contact record
 *
 * @openapiSchema Contact
 * @contractShape contact.contact
 * @contractRole canonical
 */
export declare const ContactSchema: z.ZodType<ContactDefinition, ContactSchemaInput>;
export type Contact = z.infer<typeof ContactSchema>;
export {};
