import { z } from "zod/v4";
declare const PortfolioUpdateCreateSchemaDefinition: z.ZodObject<{
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    includeAllActive: z.ZodBoolean;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    overdueReminderIntervalDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    portfolioCompanyId: z.ZodArray<z.ZodUUID>;
    reminderOffsetDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slot: z.ZodArray<z.ZodType<{
        description?: string | null | undefined;
        label: string;
        required: boolean;
        slotKey?: string | null | undefined;
        slotType: string;
    }, import("../team/request-slot-spec.ts").TeamRequestSlotSpecSchemaInput, z.core.$ZodTypeInternals<{
        description?: string | null | undefined;
        label: string;
        required: boolean;
        slotKey?: string | null | undefined;
        slotType: string;
    }, import("../team/request-slot-spec.ts").TeamRequestSlotSpecSchemaInput>>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    title: z.ZodString;
}, z.core.$strip>;
type PortfolioUpdateCreateDefinition = z.infer<typeof PortfolioUpdateCreateSchemaDefinition>;
export interface PortfolioUpdateCreateSchemaInput extends z.input<typeof PortfolioUpdateCreateSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateCreate
 * @contractShape portfolio.update-create
 * @contractRole canonical
 */
export declare const PortfolioUpdateCreateSchema: z.ZodType<PortfolioUpdateCreateDefinition, PortfolioUpdateCreateSchemaInput>;
export type PortfolioUpdateCreate = z.infer<typeof PortfolioUpdateCreateSchema>;
export {};
