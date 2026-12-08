import { z } from "zod/v4";
declare const PortfolioUpdateSchemaDefinition: z.ZodObject<{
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
    id: z.ZodUUID;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    launchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    overdueReminderIntervalDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    reminderOffsetDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    status: z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    }>;
    summary: z.ZodType<{
        approvedCount: number;
        bouncedEmailCount: number;
        inProgressCount: number;
        notStartedCount: number;
        revisionRequestedCount: number;
        submittedCount: number;
        totalCount: number;
    }, import("./update-progress-summary.ts").PortfolioUpdateProgressSummarySchemaInput, z.core.$ZodTypeInternals<{
        approvedCount: number;
        bouncedEmailCount: number;
        inProgressCount: number;
        notStartedCount: number;
        revisionRequestedCount: number;
        submittedCount: number;
        totalCount: number;
    }, import("./update-progress-summary.ts").PortfolioUpdateProgressSummarySchemaInput>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    teamId: z.ZodUUID;
    title: z.ZodString;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type PortfolioUpdateDefinition = z.infer<typeof PortfolioUpdateSchemaDefinition>;
export interface PortfolioUpdateSchemaInput extends z.input<typeof PortfolioUpdateSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdate
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @contractShape portfolio.update
 * @contractRole canonical
 */
export declare const PortfolioUpdateSchema: z.ZodType<PortfolioUpdateDefinition, PortfolioUpdateSchemaInput>;
export type PortfolioUpdate = z.infer<typeof PortfolioUpdateSchema>;
export {};
//# sourceMappingURL=update.d.ts.map