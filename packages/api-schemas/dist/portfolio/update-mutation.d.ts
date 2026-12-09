import { z } from "zod/v4";
declare const PortfolioUpdateMutationSchemaDefinition: z.ZodObject<{
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expectedUpdatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    overdueReminderIntervalDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    reminderOffsetDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    replyToEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    senderName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    senderTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            CLOSED: "CLOSED";
            REVOKED: "REVOKED";
        };
    }>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioUpdateMutationDefinition = z.infer<typeof PortfolioUpdateMutationSchemaDefinition>;
export interface PortfolioUpdateMutationSchemaInput extends z.input<typeof PortfolioUpdateMutationSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateMutation
 * @contractShape portfolio.update-mutation
 * @contractRole canonical
 */
export declare const PortfolioUpdateMutationSchema: z.ZodType<PortfolioUpdateMutationDefinition, PortfolioUpdateMutationSchemaInput>;
export type PortfolioUpdateMutation = z.infer<typeof PortfolioUpdateMutationSchema>;
export {};
