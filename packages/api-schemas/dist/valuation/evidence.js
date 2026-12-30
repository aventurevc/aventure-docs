// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationBandSchema } from "./band.js";
import { ValuationCompanyPathSchema } from "./company-path.js";
import { ValuationDatasetSchema } from "./dataset.js";
import { ValuationEvidenceKindSchema } from "./evidence-kind.js";
import { ValuationStakeEvidenceSchema } from "./stake-evidence.js";
const ValuationEvidenceSchemaDefinition = z.object({
    band: ValuationBandSchema,
    companyPath: ValuationCompanyPathSchema.nullish(),
    dataset: ValuationDatasetSchema,
    kind: ValuationEvidenceKindSchema,
    stakeForStage: ValuationStakeEvidenceSchema.nullish(),
    tail: z.enum(["MEASURED", "CALCULATED"]),
    /** How much this piece counted. Zero means it is shown for comparison only. */
    weight: z.number(),
});
/**
 * One independent piece of valuation evidence and how much it counted.
 *
 * @openapiSchema ValuationEvidence
 * @contractShape valuation.evidence
 * @contractRole canonical
 */
export const ValuationEvidenceSchema = ValuationEvidenceSchemaDefinition;
