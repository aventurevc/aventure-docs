import { z } from "zod/v4";
declare const TeamRequestRecipientDetailSchemaDefinition: z.ZodObject<{
    attachment: z.ZodArray<z.ZodType<{
        attachmentType: string;
        createdAt: string;
        documentId?: string | null | undefined;
        filename?: string | null | undefined;
        id: string;
        itemId?: string | null | undefined;
        note?: string | null | undefined;
        recipientId: string;
        submissionId?: string | null | undefined;
        urlLabel?: string | null | undefined;
        urlValue?: string | null | undefined;
    }, import("./request-attachment.ts").TeamRequestAttachmentSchemaInput, z.core.$ZodTypeInternals<{
        attachmentType: string;
        createdAt: string;
        documentId?: string | null | undefined;
        filename?: string | null | undefined;
        id: string;
        itemId?: string | null | undefined;
        note?: string | null | undefined;
        recipientId: string;
        submissionId?: string | null | undefined;
        urlLabel?: string | null | undefined;
        urlValue?: string | null | undefined;
    }, import("./request-attachment.ts").TeamRequestAttachmentSchemaInput>>>;
    column: z.ZodArray<z.ZodType<{
        archivedAt?: string | null | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        id: string;
        label: string;
        position: number;
        required: boolean;
        sectionLabel?: string | null | undefined;
        selectOption: string[];
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("../vault/table-column.ts").VaultTableColumnSchemaInput, z.core.$ZodTypeInternals<{
        archivedAt?: string | null | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        id: string;
        label: string;
        position: number;
        required: boolean;
        sectionLabel?: string | null | undefined;
        selectOption: string[];
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("../vault/table-column.ts").VaultTableColumnSchemaInput>>>;
    contact: z.ZodArray<z.ZodType<{
        email: string;
        id: string;
        invitedByType: string;
        name: string;
        recipientId: string;
        revokedAt?: string | null | undefined;
        role: string;
        verifiedAt?: string | null | undefined;
    }, import("./request-recipient-contact.ts").TeamRequestRecipientContactSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        id: string;
        invitedByType: string;
        name: string;
        recipientId: string;
        revokedAt?: string | null | undefined;
        role: string;
        verifiedAt?: string | null | undefined;
    }, import("./request-recipient-contact.ts").TeamRequestRecipientContactSchemaInput>>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    draftValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
    recipient: z.ZodType<{
        firstViewedAt?: string | null | undefined;
        hasBouncedEmail: boolean;
        id: string;
        lastReminderSentAt?: string | null | undefined;
        lifecycle?: string | undefined;
        linkId?: string | null | undefined;
        name: string;
        relationshipId: string;
        relationshipStage: string;
        relationshipType: string[];
        reminderCount: number;
        reportingCurrency?: string | null | undefined;
        requestId: string;
        reviewedAt?: string | null | undefined;
        revision: number;
        shareToken?: string | null | undefined;
        status: string;
        submittedAt?: string | null | undefined;
        targetType: string;
        website?: string | null | undefined;
    }, import("./request-recipient.ts").TeamRequestRecipientSchemaInput, z.core.$ZodTypeInternals<{
        firstViewedAt?: string | null | undefined;
        hasBouncedEmail: boolean;
        id: string;
        lastReminderSentAt?: string | null | undefined;
        lifecycle?: string | undefined;
        linkId?: string | null | undefined;
        name: string;
        relationshipId: string;
        relationshipStage: string;
        relationshipType: string[];
        reminderCount: number;
        reportingCurrency?: string | null | undefined;
        requestId: string;
        reviewedAt?: string | null | undefined;
        revision: number;
        shareToken?: string | null | undefined;
        status: string;
        submittedAt?: string | null | undefined;
        targetType: string;
        website?: string | null | undefined;
    }, import("./request-recipient.ts").TeamRequestRecipientSchemaInput>>;
    reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slot: z.ZodArray<z.ZodType<{
        createdAt: string;
        description?: string | null | undefined;
        id: string;
        label: string;
        linkedDocumentId?: string | null | undefined;
        position: number;
        requestId: string;
        required: boolean;
        reviewedAt?: string | null | undefined;
        reviewedByUserId?: string | null | undefined;
        slotKey?: string | null | undefined;
        slotType: string;
        status: "APPROVED" | "OPEN" | "REJECTED" | "SUBMITTED";
        updatedAt: string;
    }, import("./request-slot.ts").TeamRequestSlotSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        description?: string | null | undefined;
        id: string;
        label: string;
        linkedDocumentId?: string | null | undefined;
        position: number;
        requestId: string;
        required: boolean;
        reviewedAt?: string | null | undefined;
        reviewedByUserId?: string | null | undefined;
        slotKey?: string | null | undefined;
        slotType: string;
        status: "APPROVED" | "OPEN" | "REJECTED" | "SUBMITTED";
        updatedAt: string;
    }, import("./request-slot.ts").TeamRequestSlotSchemaInput>>>;
    submittedValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
}, z.core.$strip>;
type TeamRequestRecipientDetailDefinition = z.infer<typeof TeamRequestRecipientDetailSchemaDefinition>;
export interface TeamRequestRecipientDetailSchemaInput extends z.input<typeof TeamRequestRecipientDetailSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestRecipientDetail
 * @contractShape team.request-recipient-detail
 * @contractRole canonical
 */
export declare const TeamRequestRecipientDetailSchema: z.ZodType<TeamRequestRecipientDetailDefinition, TeamRequestRecipientDetailSchemaInput>;
export type TeamRequestRecipientDetail = z.infer<typeof TeamRequestRecipientDetailSchema>;
export {};
