import { z } from "zod/v4";
declare const RequestInboxDetailSchemaDefinition: z.ZodObject<{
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
    }, import("../portfolio/update-attachment.ts").PortfolioUpdateAttachmentSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("../portfolio/update-attachment.ts").PortfolioUpdateAttachmentSchemaInput>>>;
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
    companyName: z.ZodString;
    companyWebsite: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contact: z.ZodArray<z.ZodType<{
        email: string;
        id: string;
        invitedByType: string;
        name: string;
        recipientId: string;
        revokedAt?: string | null | undefined;
        role: string;
        verifiedAt?: string | null | undefined;
    }, import("../portfolio/update-recipient-contact.ts").PortfolioUpdateRecipientContactSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        id: string;
        invitedByType: string;
        name: string;
        recipientId: string;
        revokedAt?: string | null | undefined;
        role: string;
        verifiedAt?: string | null | undefined;
    }, import("../portfolio/update-recipient-contact.ts").PortfolioUpdateRecipientContactSchemaInput>>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    draftValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    mode: z.ZodUnion<readonly [z.ZodEnum<{
        OPEN_LINK: "OPEN_LINK";
        RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
    }>, z.ZodString]> & {
        enum: {
            OPEN_LINK: "OPEN_LINK";
            RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
        };
    };
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    priorValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
    recipientId: z.ZodUUID;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reportingCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requesterLogoPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requesterName: z.ZodString;
    requestId: z.ZodUUID;
    responseUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    revision: z.ZodInt;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    }, import("../team/request-slot.ts").TeamRequestSlotSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("../team/request-slot.ts").TeamRequestSlotSchemaInput>>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        APPROVED: "APPROVED";
        IN_PROGRESS: "IN_PROGRESS";
        NOT_STARTED: "NOT_STARTED";
        REVISION_REQUESTED: "REVISION_REQUESTED";
        SUBMITTED: "SUBMITTED";
    }>, z.ZodString]> & {
        enum: {
            APPROVED: "APPROVED";
            IN_PROGRESS: "IN_PROGRESS";
            NOT_STARTED: "NOT_STARTED";
            REVISION_REQUESTED: "REVISION_REQUESTED";
            SUBMITTED: "SUBMITTED";
        };
    };
    submittedValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    title: z.ZodString;
}, z.core.$strip>;
type RequestInboxDetailDefinition = z.infer<typeof RequestInboxDetailSchemaDefinition>;
export interface RequestInboxDetailSchemaInput extends z.input<typeof RequestInboxDetailSchemaDefinition> {
}
/**
 * @openapiSchema RequestInboxDetail
 * @contractShape request.inbox-detail
 * @contractRole canonical
 */
export declare const RequestInboxDetailSchema: z.ZodType<RequestInboxDetailDefinition, RequestInboxDetailSchemaInput>;
export type RequestInboxDetail = z.infer<typeof RequestInboxDetailSchema>;
export {};
