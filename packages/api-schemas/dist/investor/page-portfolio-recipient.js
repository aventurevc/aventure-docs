// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { InvestorPortfolioRecipientSchema } from "./portfolio-recipient.js";
import { PageableObjectSchema } from "../pageable/object.js";
import { SortObjectSchema } from "../sort/object.js";
const PageInvestorPortfolioRecipientSchemaDefinition = z.object({
    content: z.array(InvestorPortfolioRecipientSchema).optional(),
    empty: z.boolean().optional(),
    first: z.boolean().optional(),
    last: z.boolean().optional(),
    number: z.int().optional(),
    numberOfElements: z.int().optional(),
    pageable: PageableObjectSchema.optional(),
    size: z.int().optional(),
    sort: SortObjectSchema.optional(),
    totalElements: z.number().int().optional(),
    totalPages: z.int().optional(),
});
/**
 * @openapiSchema PageInvestorPortfolioRecipient
 * @contractShape investor.page-portfolio-recipient
 * @contractRole canonical
 * @ownerModule investor/page-portfolio-recipient.ts
 */
export const PageInvestorPortfolioRecipientSchema = PageInvestorPortfolioRecipientSchemaDefinition;
