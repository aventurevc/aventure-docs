import { z } from "zod/v4";
declare const PortfolioUpdateRecipientAdditionSchemaDefinition: z.ZodObject<{
    portfolioCompanyId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
type PortfolioUpdateRecipientAdditionDefinition = z.infer<typeof PortfolioUpdateRecipientAdditionSchemaDefinition>;
export interface PortfolioUpdateRecipientAdditionSchemaInput extends z.input<typeof PortfolioUpdateRecipientAdditionSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateRecipientAddition
 * @endpoint POST /v1/portfolio-updates/{updateId}/recipients
 * @contractShape portfolio.update-recipient-addition
 * @contractRole canonical
 */
export declare const PortfolioUpdateRecipientAdditionSchema: z.ZodType<PortfolioUpdateRecipientAdditionDefinition, PortfolioUpdateRecipientAdditionSchemaInput>;
export type PortfolioUpdateRecipientAddition = z.infer<typeof PortfolioUpdateRecipientAdditionSchema>;
export {};
//# sourceMappingURL=update-recipient-addition.d.ts.map