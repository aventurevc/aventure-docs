import { z } from "zod/v4";
declare const PortfolioUpdateRecipientDetailSchemaDefinition: z.ZodObject<{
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
    }, import("./update-attachment.ts").PortfolioUpdateAttachmentSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("./update-attachment.ts").PortfolioUpdateAttachmentSchemaInput>>>;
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
    }, import("./update-recipient-contact.ts").PortfolioUpdateRecipientContactSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        id: string;
        invitedByType: string;
        name: string;
        recipientId: string;
        revokedAt?: string | null | undefined;
        role: string;
        verifiedAt?: string | null | undefined;
    }, import("./update-recipient-contact.ts").PortfolioUpdateRecipientContactSchemaInput>>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    draftValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
    recipient: z.ZodType<{
        companyName: string;
        companyWebsite?: string | null | undefined;
        fileRequestId: string;
        firstViewedAt?: string | null | undefined;
        hasBouncedEmail: boolean;
        id: string;
        lastReminderSentAt?: string | null | undefined;
        portfolioCompanyId: string;
        reminderCount: number;
        reportingCurrency?: string | null | undefined;
        reviewedAt?: string | null | undefined;
        revision: number;
        status: string;
        submittedAt?: string | null | undefined;
    }, import("./update-recipient.ts").PortfolioUpdateRecipientSchemaInput, z.core.$ZodTypeInternals<{
        companyName: string;
        companyWebsite?: string | null | undefined;
        fileRequestId: string;
        firstViewedAt?: string | null | undefined;
        hasBouncedEmail: boolean;
        id: string;
        lastReminderSentAt?: string | null | undefined;
        portfolioCompanyId: string;
        reminderCount: number;
        reportingCurrency?: string | null | undefined;
        reviewedAt?: string | null | undefined;
        revision: number;
        status: string;
        submittedAt?: string | null | undefined;
    }, import("./update-recipient.ts").PortfolioUpdateRecipientSchemaInput>>;
    reviewNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slot: z.ZodArray<z.ZodType<{
        description?: string | null | undefined;
        id: string;
        label: string;
        position: number;
        required: boolean;
        slotKey?: string | null | undefined;
        slotType: string;
    }, import("./update-slot.ts").PortfolioUpdateSlotSchemaInput, z.core.$ZodTypeInternals<{
        description?: string | null | undefined;
        id: string;
        label: string;
        position: number;
        required: boolean;
        slotKey?: string | null | undefined;
        slotType: string;
    }, import("./update-slot.ts").PortfolioUpdateSlotSchemaInput>>>;
    submittedValue: z.ZodRecord<z.ZodString, z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("../vault/table-cell-value.ts").VaultTableCellValueSchemaInput>>>;
}, z.core.$strip>;
type PortfolioUpdateRecipientDetailDefinition = z.infer<typeof PortfolioUpdateRecipientDetailSchemaDefinition>;
export interface PortfolioUpdateRecipientDetailSchemaInput extends z.input<typeof PortfolioUpdateRecipientDetailSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateRecipientDetail
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @contractShape portfolio.update-recipient-detail
 * @contractRole canonical
 */
export declare const PortfolioUpdateRecipientDetailSchema: z.ZodType<PortfolioUpdateRecipientDetailDefinition, PortfolioUpdateRecipientDetailSchemaInput>;
export type PortfolioUpdateRecipientDetail = z.infer<typeof PortfolioUpdateRecipientDetailSchema>;
export {};
//# sourceMappingURL=update-recipient-detail.d.ts.map