import { z } from "zod/v4";
declare const HarnessAcquisitionBuyerDiscrepancySchemaDefinition: z.ZodObject<{
    finding: z.ZodType<{
        end?: number | null | undefined;
        evidenceView?: string | null | undefined;
        gateId?: string | null | undefined;
        quote?: string | undefined;
        sourceDocumentId?: string | null | undefined;
        sourceUrl: string;
        start?: number | null | undefined;
        statement?: string | undefined;
        writerSurface?: string | null | undefined;
    }, import("../research/finding.ts").ResearchFindingSchemaInput, z.core.$ZodTypeInternals<{
        end?: number | null | undefined;
        evidenceView?: string | null | undefined;
        gateId?: string | null | undefined;
        quote?: string | undefined;
        sourceDocumentId?: string | null | undefined;
        sourceUrl: string;
        start?: number | null | undefined;
        statement?: string | undefined;
        writerSurface?: string | null | undefined;
    }, import("../research/finding.ts").ResearchFindingSchemaInput>>;
    proposedBuyerEntityId: z.ZodUUID;
    relationshipId: z.ZodInt;
    storedBuyerEntityId: z.ZodUUID;
}, z.core.$strip>;
type HarnessAcquisitionBuyerDiscrepancyDefinition = z.infer<typeof HarnessAcquisitionBuyerDiscrepancySchemaDefinition>;
export interface HarnessAcquisitionBuyerDiscrepancySchemaInput extends z.input<typeof HarnessAcquisitionBuyerDiscrepancySchemaDefinition> {
}
/**
 * A stored acquisition of the analyzed company names a different buyer than a page the analysis run captured states.
 *
 * @openapiSchema HarnessAcquisitionBuyerDiscrepancy
 * @contractShape harness.acquisition-buyer-discrepancy
 * @contractRole canonical
 */
export declare const HarnessAcquisitionBuyerDiscrepancySchema: z.ZodType<HarnessAcquisitionBuyerDiscrepancyDefinition, HarnessAcquisitionBuyerDiscrepancySchemaInput>;
export type HarnessAcquisitionBuyerDiscrepancy = z.infer<typeof HarnessAcquisitionBuyerDiscrepancySchema>;
export {};
