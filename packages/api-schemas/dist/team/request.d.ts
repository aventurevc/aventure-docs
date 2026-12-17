import { z } from "zod/v4";
declare const TeamRequestSchemaDefinition: z.ZodObject<{
    allowedExtension: z.ZodArray<z.ZodString>;
    closedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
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
    createdAt: z.ZodISODateTime;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    launchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    linkId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    maxFileBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    maxSubmissions: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    mode: z.ZodUnion<readonly [z.ZodEnum<{
        OPEN_LINK: "OPEN_LINK";
        RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
    }>, z.ZodString]> & {
        enum: {
            OPEN_LINK: "OPEN_LINK";
            RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
        };
    };
    overdueReminderIntervalDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    reminderOffsetDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requiresEmailOtp: z.ZodBoolean;
    revokedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shareToken: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    shareUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            CLOSED: "CLOSED";
            REVOKED: "REVOKED";
        };
    };
    submissionCount: z.ZodInt;
    summary: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        approvedCount: z.ZodInt;
        bouncedEmailCount: z.ZodInt;
        inProgressCount: z.ZodInt;
        notStartedCount: z.ZodInt;
        revisionRequestedCount: z.ZodInt;
        submittedCount: z.ZodInt;
        totalCount: z.ZodInt;
    }, z.core.$strip>>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    teamId: z.ZodUUID;
    title: z.ZodString;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type TeamRequestDefinition = z.infer<typeof TeamRequestSchemaDefinition>;
export interface TeamRequestSchemaInput extends z.input<typeof TeamRequestSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequest
 * @contractShape team.request
 * @contractRole canonical
 */
export declare const TeamRequestSchema: z.ZodType<TeamRequestDefinition, TeamRequestSchemaInput>;
export type TeamRequest = z.infer<typeof TeamRequestSchema>;
export {};
