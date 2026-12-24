import { z } from "zod/v4";
declare const TeamTaskCreateSchemaDefinition: z.ZodObject<{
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
    createShareLink: z.ZodOptional<z.ZodBoolean>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    initialRecipient: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        relationshipId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.core.$strip>>>;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxFileBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    requiresEmailOtp: z.ZodOptional<z.ZodBoolean>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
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
type TeamTaskCreateDefinition = z.infer<typeof TeamTaskCreateSchemaDefinition>;
export interface TeamTaskCreateSchemaInput extends z.input<typeof TeamTaskCreateSchemaDefinition> {
}
/**
 * @openapiSchema TeamTaskCreate
 * @contractShape team.task-create
 * @contractRole canonical
 */
export declare const TeamTaskCreateSchema: z.ZodType<TeamTaskCreateDefinition, TeamTaskCreateSchemaInput>;
export type TeamTaskCreate = z.infer<typeof TeamTaskCreateSchema>;
export {};
