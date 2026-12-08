// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityProfileHeadlineSchemaKnownMembers = z.enum([
    "Company",
    "Private company",
    "Public company",
    "Public",
    "Investment Firm",
    "Fund",
    "Nonprofit",
    "Government",
    "Business Line",
    "Product",
    "Service",
    "Acquired Subsidiary",
    "Acquired",
    "Closed",
    "Closed (Acquihire)",
    "Inactive",
]);
/**
 * Profile headline derived from record kind, current market-standing ownership (Public or Private only), a Business Line's proven public controlling parent, and operating status. Never a funding stage. Render an unrecognized value verbatim.
 *
 * @openapiSchema EntityProfileHeadline
 * @contractShape entity.profile-headline
 * @contractRole canonical
 */
export const EntityProfileHeadlineSchema = Object.assign(z.union([EntityProfileHeadlineSchemaKnownMembers, z.string()]), { enum: EntityProfileHeadlineSchemaKnownMembers.enum });
