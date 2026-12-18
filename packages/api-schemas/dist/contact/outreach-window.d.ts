import { z } from "zod/v4";
declare const ContactOutreachWindowSchemaDefinition: z.ZodObject<{
    from: z.ZodISODateTime;
    until: z.ZodISODateTime;
}, z.core.$strip>;
type ContactOutreachWindowDefinition = z.infer<typeof ContactOutreachWindowSchemaDefinition>;
export interface ContactOutreachWindowSchemaInput extends z.input<typeof ContactOutreachWindowSchemaDefinition> {
}
/**
 * Half-open UTC interval [from, until) bounding a sent-email calendar period.
 *
 * @openapiSchema ContactOutreachWindow
 * @contractShape contact.outreach-window
 * @contractRole canonical
 */
export declare const ContactOutreachWindowSchema: z.ZodType<ContactOutreachWindowDefinition, ContactOutreachWindowSchemaInput>;
export type ContactOutreachWindow = z.infer<typeof ContactOutreachWindowSchema>;
export {};
