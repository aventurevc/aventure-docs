import { z } from "zod/v4";
declare const ContactEmailSenderSchemaDefinition: z.ZodObject<{
    address: z.ZodString;
    id: z.ZodUUID;
    isHosted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    oauthClient: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        AI_AGENT: "AI_AGENT";
        APP: "APP";
    }>>>;
    provider: z.ZodUnion<readonly [z.ZodEnum<{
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
}, z.core.$strip>;
type ContactEmailSenderDefinition = z.infer<typeof ContactEmailSenderSchemaDefinition>;
export interface ContactEmailSenderSchemaInput extends z.input<typeof ContactEmailSenderSchemaDefinition> {
}
/**
 * @openapiSchema ContactEmailSender
 * @contractShape contact.email-sender
 * @contractRole canonical
 */
export declare const ContactEmailSenderSchema: z.ZodType<ContactEmailSenderDefinition, ContactEmailSenderSchemaInput>;
export type ContactEmailSender = z.infer<typeof ContactEmailSenderSchema>;
export {};
