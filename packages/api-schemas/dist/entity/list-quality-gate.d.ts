import { z } from "zod/v4";
/**
 * Extra check on listed entities. COMPANY_LISTING_READY returns only operating companies and business lines that have a real (not generated) logo, a founding year, a current headquarters, and recorded positive funding with a stage; NONE applies no extra check.
 *
 * @openapiSchema EntityListQualityGate
 * @contractShape entity.list-quality-gate
 * @contractRole canonical
 */
export declare const EntityListQualityGateSchema: z.ZodEnum<{
    COMPANY_LISTING_READY: "COMPANY_LISTING_READY";
    NONE: "NONE";
}>;
export type EntityListQualityGate = z.infer<typeof EntityListQualityGateSchema>;
