import { z } from "zod/v4";
declare const PortfolioUpdateSendOutcomeSchemaDefinition: z.ZodObject<{
    enqueuedCount: z.ZodInt;
    launchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    skippedCount: z.ZodInt;
    updateId: z.ZodUUID;
}, z.core.$strip>;
type PortfolioUpdateSendOutcomeDefinition = z.infer<typeof PortfolioUpdateSendOutcomeSchemaDefinition>;
export interface PortfolioUpdateSendOutcomeSchemaInput extends z.input<typeof PortfolioUpdateSendOutcomeSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateSendOutcome
 * @endpoint POST /v1/portfolio-updates/{updateId}/remind
 * @endpoint POST /v1/portfolio-updates/{updateId}/send
 * @contractShape portfolio.update-send-outcome
 * @contractRole canonical
 */
export declare const PortfolioUpdateSendOutcomeSchema: z.ZodType<PortfolioUpdateSendOutcomeDefinition, PortfolioUpdateSendOutcomeSchemaInput>;
export type PortfolioUpdateSendOutcome = z.infer<typeof PortfolioUpdateSendOutcomeSchema>;
export {};
//# sourceMappingURL=update-send-outcome.d.ts.map