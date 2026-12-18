import { z } from "zod/v4";
declare const ContactOutreachSentSchemaDefinition: z.ZodObject<{
    count: z.ZodNumber;
    period: z.ZodEnum<{
        THIS_MONTH: "THIS_MONTH";
        THIS_WEEK: "THIS_WEEK";
        THIS_YEAR: "THIS_YEAR";
        TODAY: "TODAY";
        YESTERDAY: "YESTERDAY";
    }>;
    window: z.ZodType<{
        from: string;
        until: string;
    }, import("./outreach-window.ts").ContactOutreachWindowSchemaInput, z.core.$ZodTypeInternals<{
        from: string;
        until: string;
    }, import("./outreach-window.ts").ContactOutreachWindowSchemaInput>>;
}, z.core.$strip>;
type ContactOutreachSentDefinition = z.infer<typeof ContactOutreachSentSchemaDefinition>;
export interface ContactOutreachSentSchemaInput extends z.input<typeof ContactOutreachSentSchemaDefinition> {
}
/**
 * Accepted personal email count for one calendar period and its exact UTC window.
 *
 * @openapiSchema ContactOutreachSent
 * @contractShape contact.outreach-sent
 * @contractRole canonical
 */
export declare const ContactOutreachSentSchema: z.ZodType<ContactOutreachSentDefinition, ContactOutreachSentSchemaInput>;
export type ContactOutreachSent = z.infer<typeof ContactOutreachSentSchema>;
export {};
