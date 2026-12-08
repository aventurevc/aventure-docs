import { z } from "zod/v4";
declare const PortfolioUpdateRecipientContactSchemaDefinition: z.ZodObject<{
    email: z.ZodString;
    id: z.ZodUUID;
    invitedByType: z.ZodString;
    name: z.ZodString;
    recipientId: z.ZodUUID;
    revokedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    role: z.ZodString;
    verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type PortfolioUpdateRecipientContactDefinition = z.infer<typeof PortfolioUpdateRecipientContactSchemaDefinition>;
export interface PortfolioUpdateRecipientContactSchemaInput extends z.input<typeof PortfolioUpdateRecipientContactSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateRecipientContact
 * @contractShape portfolio.update-recipient-contact
 * @contractRole canonical
 */
export declare const PortfolioUpdateRecipientContactSchema: z.ZodType<PortfolioUpdateRecipientContactDefinition, PortfolioUpdateRecipientContactSchemaInput>;
export type PortfolioUpdateRecipientContact = z.infer<typeof PortfolioUpdateRecipientContactSchema>;
export {};
