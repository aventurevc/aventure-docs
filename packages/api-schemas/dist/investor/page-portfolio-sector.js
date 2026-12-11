// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { InvestorPortfolioSectorSchema } from "./portfolio-sector.js";
import { PageableObjectSchema } from "../pageable/object.js";
import { SortObjectSchema } from "../sort/object.js";
const PageInvestorPortfolioSectorSchemaDefinition = z.object({
    content: z.array(InvestorPortfolioSectorSchema).optional(),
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
 * @openapiSchema PageInvestorPortfolioSector
 * @contractShape investor.page-portfolio-sector
 * @contractRole canonical
 * @ownerModule investor/page-portfolio-sector.ts
 */
export const PageInvestorPortfolioSectorSchema = PageInvestorPortfolioSectorSchemaDefinition;
