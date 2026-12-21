// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactSchemaDefinition = z.object({
    clerkUserId: z.string().nullish(),
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    email: z.string().nullish(),
    /** True while an account created by a guest Checkout has not confirmed its email: every request except reading this profile and the subscription is refused with 403 and code email_confirmation_required. Set on the authenticated profile read; false everywhere else. */
    emailConfirmationRequired: z.boolean().optional(),
    emailConfirmed: z.iso.datetime({ offset: true }).nullish(),
    id: z.string(),
    nameFirst: z.string().nullish(),
    nameFull: z.string().nullish(),
    nameLast: z.string().nullish(),
    nameNickname: z.string().nullish(),
    /** RBAC permissions granted to the contact's account */
    rbacPermission: z.array(z.string()),
    /** RBAC roles granted to the contact's account */
    rbacRole: z.array(z.string()),
    role: z.string().nullish(),
    socialLinkedinUrl: z.string().nullish(),
    socialXTwitterUrl: z.string().nullish(),
    status: z.string().nullish(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
    userPhotoUploadPath: z.string().nullish(),
    userTimezone: z.string().nullish(),
    /** User type labels assigned to the contact */
    userType: z.array(z.string()),
});
/**
 * Canonical read projection of an app user contact record
 *
 * @openapiSchema Contact
 * @contractShape contact.contact
 * @contractRole canonical
 */
export const ContactSchema = ContactSchemaDefinition;
