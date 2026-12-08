import { z } from "zod/v4";
declare const PortfolioUpdateRemindSchemaDefinition: z.ZodObject<{
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recipientId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
type PortfolioUpdateRemindDefinition = z.infer<typeof PortfolioUpdateRemindSchemaDefinition>;
export interface PortfolioUpdateRemindSchemaInput extends z.input<typeof PortfolioUpdateRemindSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateRemindInput
 * @endpoint POST /v1/portfolio-updates/{updateId}/remind
 * @contractShape portfolio.update-remind
 * @contractRole canonical
 */
export declare const PortfolioUpdateRemindSchema: z.ZodType<PortfolioUpdateRemindDefinition, PortfolioUpdateRemindSchemaInput>;
export type PortfolioUpdateRemind = z.infer<typeof PortfolioUpdateRemindSchema>;
export {};
//# sourceMappingURL=update-remind.d.ts.map