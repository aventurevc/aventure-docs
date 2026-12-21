// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioContactSchema } from "./contact.js";
import { TeamRelationshipStatusSchema } from "../team/relationship-status.js";
const PortfolioCompanySchemaDefinition = z.object({
    cohort: z.string().nullish(),
    companyEntityId: z.uuid().nullish(),
    contact: z.array(PortfolioContactSchema),
    createdAt: z.iso.datetime({ offset: true }),
    entityLogoPath: z.string().nullish(),
    entityPublicPath: z.string().nullish(),
    hasBouncedContact: z.boolean(),
    id: z.uuid(),
    name: z.string(),
    notes: z.string().nullish(),
    ownerUserId: z.uuid().nullish(),
    revision: z.int(),
    stage: z.string().nullish(),
    status: TeamRelationshipStatusSchema,
    teamId: z.uuid(),
    updatedAt: z.iso.datetime({ offset: true }),
    website: z.string().nullish(),
});
/**
 * @openapiSchema PortfolioCompany
 * @contractShape portfolio.company
 * @contractRole canonical
 */
export const PortfolioCompanySchema = PortfolioCompanySchemaDefinition;
