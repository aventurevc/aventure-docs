// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const FundingStageSchemaKnownMembers = z.enum([
    "Angel",
    "Pre-Seed",
    "Seed",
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
    "Late Stage Private",
    "Investment Firm",
    "Fund",
    "Nonprofit",
    "Government",
    "Public",
    "Acquired",
    "Acquired Subsidiary",
    "Bankrupt",
]);
/**
 * Funding stage only, emitted by the entity fundraise rollup. The record headline is profileStatus.headline; the entity-type and operating-status members are deprecated as a headline and retire in a later contract change. Transaction classifications such as Debt, IPO, and Acquisition are not entity stages.
 *
 * @openapiSchema FundingStage
 * @contractShape funding.stage
 * @contractRole canonical
 */
export const FundingStageSchema = Object.assign(z.union([FundingStageSchemaKnownMembers, z.string()]), { enum: FundingStageSchemaKnownMembers.enum });
