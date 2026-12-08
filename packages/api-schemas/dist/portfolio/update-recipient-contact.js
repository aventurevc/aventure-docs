// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateRecipientContactSchemaDefinition = z.object({
    email: z.string(),
    id: z.uuid(),
    invitedByType: z.string(),
    name: z.string(),
    recipientId: z.uuid(),
    revokedAt: z.iso.datetime({ offset: true }).nullish(),
    role: z.string(),
    verifiedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * @openapiSchema PortfolioUpdateRecipientContact
 * @contractShape portfolio.update-recipient-contact
 * @contractRole canonical
 */
export const PortfolioUpdateRecipientContactSchema = PortfolioUpdateRecipientContactSchemaDefinition;
