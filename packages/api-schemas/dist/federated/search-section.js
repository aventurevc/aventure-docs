// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const FederatedSearchSectionSchemaKnownMembers = z.enum([
    "person",
    "company",
    "productService",
    "investor",
    "operatingCompany",
    "otherOrganization",
    "investmentFirm",
    "fund",
]);
/**
 * Result section a search page renders: people; operating companies and business lines; other organizations (nonprofits and governments); products and services; investment firms; or funds. Legacy company aggregates operating companies, business lines, nonprofits, and governments; legacy investor aggregates investment firms and funds. Neither legacy aggregate is emitted in section order.
 *
 * @openapiSchema FederatedSearchSection
 * @contractShape federated.search-section
 * @contractRole canonical
 */
export const FederatedSearchSectionSchema = Object.assign(z.union([FederatedSearchSectionSchemaKnownMembers, z.string()]), { enum: FederatedSearchSectionSchemaKnownMembers.enum });
