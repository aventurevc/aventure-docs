// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRequestRecipientContactSchemaDefinition = z.object({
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
 * @openapiSchema TeamRequestRecipientContact
 * @contractShape team.request-recipient-contact
 * @contractRole canonical
 */
export const TeamRequestRecipientContactSchema = TeamRequestRecipientContactSchemaDefinition;
/**
 * @deprecated Use TeamRequestRecipientContactSchema instead.
 * @openapiSchema TeamRequestRecipientContact
 * @contractShape team.request-recipient-contact
 * @contractRole projection
 */
export { TeamRequestRecipientContactSchema as PortfolioUpdateRecipientContactSchema, };
