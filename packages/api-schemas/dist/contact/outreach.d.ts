import { z } from "zod/v4";
declare const ContactOutreachSchemaDefinition: z.ZodObject<{
    entity: z.ZodArray<z.ZodType<{
        acceptedAt?: string | null | undefined;
        entityId: string;
        markedAt?: string | null | undefined;
    }, import("./outreach-entity.ts").ContactOutreachEntitySchemaInput, z.core.$ZodTypeInternals<{
        acceptedAt?: string | null | undefined;
        entityId: string;
        markedAt?: string | null | undefined;
    }, import("./outreach-entity.ts").ContactOutreachEntitySchemaInput>>>;
    nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    person: z.ZodArray<z.ZodType<{
        acceptedAt?: string | null | undefined;
        markedAt?: string | null | undefined;
        personId: string;
    }, import("./outreach-person.ts").ContactOutreachPersonSchemaInput, z.core.$ZodTypeInternals<{
        acceptedAt?: string | null | undefined;
        markedAt?: string | null | undefined;
        personId: string;
    }, import("./outreach-person.ts").ContactOutreachPersonSchemaInput>>>;
    receipt: z.ZodArray<z.ZodType<{
        acceptedAt: string;
        addresses?: {
            recipient: string;
            sender: string;
        } | null | undefined;
        intentId: string;
        personId?: string | null | undefined;
        personName?: string | null | undefined;
        personSlug?: string | null | undefined;
    }, import("./outreach-receipt.ts").ContactOutreachReceiptSchemaInput, z.core.$ZodTypeInternals<{
        acceptedAt: string;
        addresses?: {
            recipient: string;
            sender: string;
        } | null | undefined;
        intentId: string;
        personId?: string | null | undefined;
        personName?: string | null | undefined;
        personSlug?: string | null | undefined;
    }, import("./outreach-receipt.ts").ContactOutreachReceiptSchemaInput>>>;
    summary: z.ZodArray<z.ZodType<{
        count: number;
        period: "THIS_MONTH" | "THIS_WEEK" | "THIS_YEAR" | "TODAY" | "YESTERDAY";
        window: {
            from: string;
            until: string;
        };
    }, import("./outreach-sent.ts").ContactOutreachSentSchemaInput, z.core.$ZodTypeInternals<{
        count: number;
        period: "THIS_MONTH" | "THIS_WEEK" | "THIS_YEAR" | "TODAY" | "YESTERDAY";
        window: {
            from: string;
            until: string;
        };
    }, import("./outreach-sent.ts").ContactOutreachSentSchemaInput>>>;
}, z.core.$strip>;
type ContactOutreachDefinition = z.infer<typeof ContactOutreachSchemaDefinition>;
export interface ContactOutreachSchemaInput extends z.input<typeof ContactOutreachSchemaDefinition> {
}
/**
 * Caller-scoped outreach activity: per-person and per-entity contact timestamps, sent-email counts across calendar periods, and keyset-paged accepted email receipts.
 *
 * @openapiSchema ContactOutreach
 * @contractShape contact.outreach
 * @contractRole canonical
 */
export declare const ContactOutreachSchema: z.ZodType<ContactOutreachDefinition, ContactOutreachSchemaInput>;
export type ContactOutreach = z.infer<typeof ContactOutreachSchema>;
export {};
