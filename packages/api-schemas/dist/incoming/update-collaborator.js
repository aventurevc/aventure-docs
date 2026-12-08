// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const IncomingUpdateCollaboratorSchemaDefinition = z.object({
    email: z.email().max(320),
    name: z.string().max(200),
});
/**
 * @openapiSchema IncomingUpdateCollaboratorInput
 * @endpoint POST /v1/incoming-updates/{recipientId}/collaborators
 * @contractShape incoming.update-collaborator
 * @contractRole canonical
 */
export const IncomingUpdateCollaboratorSchema = IncomingUpdateCollaboratorSchemaDefinition;
//# sourceMappingURL=update-collaborator.js.map