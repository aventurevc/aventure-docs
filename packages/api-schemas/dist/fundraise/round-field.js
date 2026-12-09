// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const FundraiseRoundFieldSchemaKnownMembers = z.enum([
    "round",
    "roundType",
    "financialInstrumentType",
    "investorCount",
    "amountRaised",
    "currency",
    "dateAnnounced",
    "dateFundingComplete",
    "valuationPostMoney",
    "valuationPreMoney",
    "dateInvestorExit",
    "status",
]);
/**
 * A funding round field a write asserted that its cited source did not support.
 *
 * @openapiSchema FundraiseRoundField
 * @contractShape fundraise.round-field
 * @contractRole canonical
 */
export const FundraiseRoundFieldSchema = Object.assign(z.union([FundraiseRoundFieldSchemaKnownMembers, z.string()]), { enum: FundraiseRoundFieldSchemaKnownMembers.enum });
