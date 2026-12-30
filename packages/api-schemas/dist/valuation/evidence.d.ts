import { z } from "zod/v4";
declare const ValuationEvidenceSchemaDefinition: z.ZodObject<{
    band: z.ZodObject<{
        maxBound: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        minBound: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        p1: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        p10: z.ZodNumber;
        p25: z.ZodNumber;
        p5: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        p50: z.ZodNumber;
        p75: z.ZodNumber;
        p90: z.ZodNumber;
        p95: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        p99: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>;
    companyPath: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        earlier: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            date: z.ZodString;
            fundraiseTransactionId: z.ZodUUID;
            postMoneyUsd: z.ZodNumber;
        }, z.core.$strip>>>;
        later: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            date: z.ZodString;
            fundraiseTransactionId: z.ZodUUID;
            postMoneyUsd: z.ZodNumber;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    dataset: z.ZodType<{
        description: string;
        periodEnd: string;
        periodStart: string;
        sampleCount?: number | null | undefined;
    }, import("./dataset.ts").ValuationDatasetSchemaInput, z.core.$ZodTypeInternals<{
        description: string;
        periodEnd: string;
        periodStart: string;
        sampleCount?: number | null | undefined;
    }, import("./dataset.ts").ValuationDatasetSchemaInput>>;
    evidenceClass: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        direct: "direct";
        indirect: "indirect";
        inferred: "inferred";
    }>, z.ZodString]> & {
        enum: {
            direct: "direct";
            indirect: "indirect";
            inferred: "inferred";
        };
    }>>;
    kind: z.ZodUnion<readonly [z.ZodEnum<{
        COMPANY_PATH: "COMPANY_PATH";
        STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
    }>, z.ZodString]> & {
        enum: {
            COMPANY_PATH: "COMPANY_PATH";
            STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
        };
    };
    sourceType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ACCELERATOR_TERMS: "ACCELERATOR_TERMS";
        COMPANY_PATH: "COMPANY_PATH";
        CONVERTIBLE_CAP: "CONVERTIBLE_CAP";
        FUND_MARK: "FUND_MARK";
        MODELED_FUNDAMENTAL: "MODELED_FUNDAMENTAL";
        STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
        STATUTORY_ALLOTMENT: "STATUTORY_ALLOTMENT";
    }>, z.ZodString]> & {
        enum: {
            ACCELERATOR_TERMS: "ACCELERATOR_TERMS";
            COMPANY_PATH: "COMPANY_PATH";
            CONVERTIBLE_CAP: "CONVERTIBLE_CAP";
            FUND_MARK: "FUND_MARK";
            MODELED_FUNDAMENTAL: "MODELED_FUNDAMENTAL";
            STAKE_FOR_STAGE: "STAKE_FOR_STAGE";
            STATUTORY_ALLOTMENT: "STATUTORY_ALLOTMENT";
        };
    }>>;
    stakeForStage: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        stage: z.ZodEnum<{
            angel: "angel";
            preseed: "preseed";
            sA: "sA";
            sB: "sB";
            sC: "sC";
            sD: "sD";
            sE: "sE";
            "sF+": "sF+";
            seed: "seed";
        }>;
        stakeP10: z.ZodNumber;
        stakeP50: z.ZodNumber;
        stakeP90: z.ZodNumber;
    }, z.core.$strip>>>;
    tail: z.ZodUnion<readonly [z.ZodEnum<{
        CALCULATED: "CALCULATED";
        MEASURED: "MEASURED";
    }>, z.ZodString]> & {
        enum: {
            CALCULATED: "CALCULATED";
            MEASURED: "MEASURED";
        };
    };
    weight: z.ZodNumber;
}, z.core.$strip>;
type ValuationEvidenceDefinition = z.infer<typeof ValuationEvidenceSchemaDefinition>;
export interface ValuationEvidenceSchemaInput extends z.input<typeof ValuationEvidenceSchemaDefinition> {
}
/**
 * One independent piece of valuation evidence and how much it counted.
 *
 * @openapiSchema ValuationEvidence
 * @contractShape valuation.evidence
 * @contractRole canonical
 */
export declare const ValuationEvidenceSchema: z.ZodType<ValuationEvidenceDefinition, ValuationEvidenceSchemaInput>;
export type ValuationEvidence = z.infer<typeof ValuationEvidenceSchema>;
export {};
