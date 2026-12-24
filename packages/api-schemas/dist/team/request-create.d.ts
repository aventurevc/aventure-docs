import { z } from "zod/v4";
declare const TeamRequestCreateSchemaDefinition: z.ZodObject<{
    allowedExtension: z.ZodOptional<z.ZodArray<z.ZodString>>;
    column: z.ZodOptional<z.ZodArray<z.ZodType<{
        archived?: boolean | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required?: boolean | undefined;
        sectionLabel?: string | null | undefined;
        selectOption?: string[] | undefined;
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("../vault/table-column-input.ts").VaultTableColumnInputSchemaInput, z.core.$ZodTypeInternals<{
        archived?: boolean | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required?: boolean | undefined;
        sectionLabel?: string | null | undefined;
        selectOption?: string[] | undefined;
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("../vault/table-column-input.ts").VaultTableColumnInputSchemaInput>>>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    includeAllActive: z.ZodOptional<z.ZodBoolean>;
    inlineRecipient: z.ZodOptional<z.ZodArray<z.ZodType<{
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        lifecycle?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipStage?: string | null | undefined;
        relationshipType?: string[] | null | undefined;
        targetType: string;
        website?: string | null | undefined;
    }, import("./request-inline-recipient.ts").TeamRequestInlineRecipientSchemaInput, z.core.$ZodTypeInternals<{
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        lifecycle?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipStage?: string | null | undefined;
        relationshipType?: string[] | null | undefined;
        targetType: string;
        website?: string | null | undefined;
    }, import("./request-inline-recipient.ts").TeamRequestInlineRecipientSchemaInput>>>>;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxFileBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    maxSubmissions: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    mode: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        OPEN_LINK: "OPEN_LINK";
        RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
    }>, z.ZodString]> & {
        enum: {
            OPEN_LINK: "OPEN_LINK";
            RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
        };
    }>;
    overdueReminderIntervalDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    relationshipId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    reminderOffsetDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    requiresEmailOtp: z.ZodOptional<z.ZodBoolean>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slot: z.ZodOptional<z.ZodArray<z.ZodType<{
        description?: string | null | undefined;
        label?: string | null | undefined;
        linkedDocumentId?: string | null | undefined;
        position?: number | null | undefined;
        required?: boolean | null | undefined;
        slotKey?: string | null | undefined;
        slotType?: string | null | undefined;
        status?: "APPROVED" | "OPEN" | "REJECTED" | "SUBMITTED" | null | undefined;
    }, import("./request-slot-mutation.ts").TeamRequestSlotMutationSchemaInput, z.core.$ZodTypeInternals<{
        description?: string | null | undefined;
        label?: string | null | undefined;
        linkedDocumentId?: string | null | undefined;
        position?: number | null | undefined;
        required?: boolean | null | undefined;
        slotKey?: string | null | undefined;
        slotType?: string | null | undefined;
        status?: "APPROVED" | "OPEN" | "REJECTED" | "SUBMITTED" | null | undefined;
    }, import("./request-slot-mutation.ts").TeamRequestSlotMutationSchemaInput>>>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    title: z.ZodString;
}, z.core.$strip>;
type TeamRequestCreateDefinition = z.infer<typeof TeamRequestCreateSchemaDefinition>;
export interface TeamRequestCreateSchemaInput extends z.input<typeof TeamRequestCreateSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestCreate
 * @contractShape team.request-create
 * @contractRole canonical
 */
export declare const TeamRequestCreateSchema: z.ZodType<TeamRequestCreateDefinition, TeamRequestCreateSchemaInput>;
export type TeamRequestCreate = z.infer<typeof TeamRequestCreateSchema>;
export {};
