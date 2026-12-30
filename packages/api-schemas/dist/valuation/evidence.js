// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SignalEvidenceClassSchema } from "../signal/evidence-class.js";
import { ValuationBandSchema } from "./band.js";
import { ValuationCompanyPathSchema } from "./company-path.js";
import { ValuationDatasetSchema } from "./dataset.js";
import { ValuationEvidenceKindSchema } from "./evidence-kind.js";
import { ValuationEvidenceSourceTypeSchema } from "./evidence-source-type.js";
import { ValuationStakeEvidenceSchema } from "./stake-evidence.js";
import { ValuationTailSchema } from "./tail.js";
const ValuationEvidenceSchemaDefinition = z.object({
    band: ValuationBandSchema,
    companyPath: ValuationCompanyPathSchema.nullish(),
    dataset: ValuationDatasetSchema,
    /** Shared evidence strength class for this piece of evidence. */
    evidenceClass: SignalEvidenceClassSchema.nullish(),
    kind: ValuationEvidenceKindSchema,
    /** Granular extensible evidence source type. Complements legacy kind without breaking clients that parse kind as a closed enum. */
    sourceType: ValuationEvidenceSourceTypeSchema.nullish(),
    stakeForStage: ValuationStakeEvidenceSchema.nullish(),
    tail: ValuationTailSchema,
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
