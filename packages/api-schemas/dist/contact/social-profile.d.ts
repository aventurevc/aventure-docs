import { z } from "zod/v4";
declare const ContactSocialProfileSchemaDefinition: z.ZodObject<{
    socialLinkedinUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    socialXTwitterUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type ContactSocialProfileDefinition = z.infer<typeof ContactSocialProfileSchemaDefinition>;
export interface ContactSocialProfileSchemaInput extends z.input<typeof ContactSocialProfileSchemaDefinition> {
}
/**
 * Authenticated user's social profile URLs
 *
 * @openapiSchema ContactSocialProfile
 * @contractShape contact.social-profile
 * @contractRole canonical
 */
export declare const ContactSocialProfileSchema: z.ZodType<ContactSocialProfileDefinition, ContactSocialProfileSchemaInput>;
export type ContactSocialProfile = z.infer<typeof ContactSocialProfileSchema>;
export {};
