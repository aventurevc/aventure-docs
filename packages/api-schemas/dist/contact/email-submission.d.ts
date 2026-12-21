import { z } from "zod/v4";
declare const ContactEmailSubmissionSchemaDefinition: z.ZodObject<{
    intentId: z.ZodUUID;
    outcome: z.ZodEnum<{
        ACCEPTED: "ACCEPTED";
        REFUSED: "REFUSED";
        UNKNOWN: "UNKNOWN";
    }>;
}, z.core.$strip>;
type ContactEmailSubmissionDefinition = z.infer<typeof ContactEmailSubmissionSchemaDefinition>;
export interface ContactEmailSubmissionSchemaInput extends z.input<typeof ContactEmailSubmissionSchemaDefinition> {
}
/**
 * @openapiSchema ContactEmailSubmission
 * @contractShape contact.email-submission
 * @contractRole canonical
 */
export declare const ContactEmailSubmissionSchema: z.ZodType<ContactEmailSubmissionDefinition, ContactEmailSubmissionSchemaInput>;
export type ContactEmailSubmission = z.infer<typeof ContactEmailSubmissionSchema>;
export {};
