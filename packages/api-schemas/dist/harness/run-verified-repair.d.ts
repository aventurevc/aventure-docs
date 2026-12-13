import { z } from "zod/v4";
/**
 * Receipt that the server admitted an analysis run's discrepancy: the repair task, the catalog revision that routed it, and the evidence checked.
 *
 * @openapiSchema HarnessRunVerifiedRepair
 * @contractShape harness.run-verified-repair
 * @contractRole canonical
 */
export declare const HarnessRunVerifiedRepairSchema: z.ZodObject<{
    acquisitionBuyer: z.ZodType<{
        finding: {
            end?: number | null | undefined;
            evidenceView?: string | null | undefined;
            gateId?: string | null | undefined;
            quote?: string | undefined;
            sourceDocumentId?: string | null | undefined;
            sourceUrl: string;
            start?: number | null | undefined;
            statement?: string | undefined;
            writerSurface?: string | null | undefined;
        };
        proposedBuyerEntityId: string;
        relationshipId: number;
        storedBuyerEntityId: string;
    }, import("./acquisition-buyer-discrepancy.ts").HarnessAcquisitionBuyerDiscrepancySchemaInput, z.core.$ZodTypeInternals<{
        finding: {
            end?: number | null | undefined;
            evidenceView?: string | null | undefined;
            gateId?: string | null | undefined;
            quote?: string | undefined;
            sourceDocumentId?: string | null | undefined;
            sourceUrl: string;
            start?: number | null | undefined;
            statement?: string | undefined;
            writerSurface?: string | null | undefined;
        };
        proposedBuyerEntityId: string;
        relationshipId: number;
        storedBuyerEntityId: string;
    }, import("./acquisition-buyer-discrepancy.ts").HarnessAcquisitionBuyerDiscrepancySchemaInput>>;
    catalogRevision: z.ZodInt;
    entityId: z.ZodUUID;
    taskKey: z.ZodString;
}, z.core.$strip>;
export interface HarnessRunVerifiedRepairSchemaInput extends z.input<typeof HarnessRunVerifiedRepairSchema> {
}
export type HarnessRunVerifiedRepair = z.infer<typeof HarnessRunVerifiedRepairSchema>;
