// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const FundraiseRoundLabelSchemaKnownMembers = z.enum([
    "Angel",
    "Pre-Seed",
    "Seed",
    "Pre-Series A",
    "Pre-Series B",
    "Pre-Series C",
    "Pre-Series D",
    "Pre-Series E",
    "Series A",
    "Series B",
    "Series C",
    "Series D",
    "Series E",
    "Series F",
    "Series G",
    "Series H",
    "Series I",
    "Series J",
    "Series K",
    "Series L",
    "Series M",
    "Series N",
    "Series O",
    "Series P",
    "Series Q",
    "Series R",
    "Series S",
    "Series T",
    "Series U",
    "Series V",
    "Series W",
    "Series X",
    "Series Y",
    "Series Z",
    "Series Unknown",
    "Late Stage Private",
    "Bridge",
    "SAFE",
    "Convertible Note",
    "Debt",
    "Grant",
    "Non-Equity Assistance",
    "Accelerator",
    "Equity Crowdfunding",
    "Product Crowdfunding",
    "Initial Coin Offering",
    "Corporate Round",
    "Private Equity",
    "Secondary Market",
    "Private Placement",
    "Rights Issue",
    "Public",
    "IPO",
    "Post IPO",
    "Post IPO Equity",
    "Post IPO Debt",
    "Post IPO Secondary",
    "Acquisition",
    "Take Private",
    "Bankruptcy",
    "Bankruptcy (Chapter 7)",
    "Bankruptcy (Chapter 11)",
    "Bankruptcy (Chapter 15)",
    "Bankruptcy (Administration)",
    "Bankruptcy (Receivership)",
    "Bankruptcy (Liquidation)",
    "Bankruptcy (Insolvency)",
    "Bankruptcy (CCAA)",
    "Fund Close",
    "Undisclosed",
]);
/**
 * Funding-round label, always one of these English values. Send the value exactly as listed. Translate a source's own wording to the closest value: a listed company's numbered share series or directed share issue is Private Placement (or Rights Issue when existing shareholders hold subscription rights), never a Series letter; Series letters name venture rounds only. Use Undisclosed when the source names no round type.
 *
 * @openapiSchema FundraiseRoundLabel
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/people/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/fundraise-rounds
 * @endpoint GET /v1/entities/{entityId}/fundraise-rounds/{fundraiseRoundId}
 * @endpoint GET /v1/entities/{entityId}/investments
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/investors/people
 * @endpoint GET /v1/entities/{entityId}/similar
 * @endpoint GET /v1/entities/search/jobs/{jobId}
 * @endpoint GET /v1/lookup/jobs/{jobId}
 * @endpoint GET /v1/people/{personId}
 * @endpoint GET /v1/people/{personId}/graph
 * @endpoint GET /v1/people/{personId}/investments
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/lookup/mentions
 * @endpoint POST /v1/people/lookup-batch
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/natural/people
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityFundraiseSchema
 * @usedBySchema EntityFundraiseTransactionSchema
 * @usedBySchema PersonGraphCoInvestorSchema
 * @usedBySchema PersonInvestmentSchema
 * @usedBySchema RoundLabelSchema
 * @contractShape fundraise.round-label
 * @contractRole canonical
 */
export const FundraiseRoundLabelSchema = Object.assign(z.union([FundraiseRoundLabelSchemaKnownMembers, z.string()]), { enum: FundraiseRoundLabelSchemaKnownMembers.enum });
//# sourceMappingURL=round-label.js.map