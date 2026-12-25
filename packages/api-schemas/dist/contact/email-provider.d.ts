import { z } from "zod/v4";
/**
 * The kind of account a sender sends from. GMAIL and MICROSOFT connect through the provider's own sign-in, and SMTP connects any other mail server with its password. RESEND is not generally available.
 *
 * @openapiSchema ContactEmailProvider
 * @contractShape contact.email-provider
 * @contractRole canonical
 */
export declare const ContactEmailProviderSchema: z.ZodUnion<readonly [z.ZodEnum<{
    GMAIL: "GMAIL";
    MICROSOFT: "MICROSOFT";
    RESEND: "RESEND";
    SMTP: "SMTP";
}>, z.ZodString]> & {
    enum: {
        GMAIL: "GMAIL";
        MICROSOFT: "MICROSOFT";
        RESEND: "RESEND";
        SMTP: "SMTP";
    };
};
export type ContactEmailProvider = z.infer<typeof ContactEmailProviderSchema>;
