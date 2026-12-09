// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioContactCreateSchemaDefinition = z.object({
    email: z.email().max(320),
    isPrimary: z.boolean(),
    name: z.string().max(200),
    personEntityId: z.uuid().nullish(),
    roleTitle: z.string().max(120).nullish(),
});
/**
 * @openapiSchema PortfolioContactCreate
 * @contractShape portfolio.contact-create
 * @contractRole canonical
 */
export const PortfolioContactCreateSchema = PortfolioContactCreateSchemaDefinition;
