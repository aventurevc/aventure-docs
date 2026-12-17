import { z } from "zod/v4";
declare const TeamTaskSchemaDefinition: z.ZodObject<{
    allowedExtension: z.ZodArray<z.ZodString>;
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
    entryCount: z.ZodInt;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    id: z.ZodUUID;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    linkId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    maxFileBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    requiresEmailOtp: z.ZodBoolean;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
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
type TeamTaskDefinition = z.infer<typeof TeamTaskSchemaDefinition>;
export interface TeamTaskSchemaInput extends z.input<typeof TeamTaskSchemaDefinition> {
}
/**
 * @openapiSchema TeamTask
 * @contractShape team.task
 * @contractRole canonical
 */
export declare const TeamTaskSchema: z.ZodType<TeamTaskDefinition, TeamTaskSchemaInput>;
export type TeamTask = z.infer<typeof TeamTaskSchema>;
export {};
