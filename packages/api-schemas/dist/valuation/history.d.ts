import { z } from "zod/v4";
/**
 * A company's value over time: the values on record, the line and likely range between them, its stock market value, and the story told by those figures.
 *
 * @openapiSchema ValuationHistory
 * @contractShape valuation.history
 * @contractRole canonical
 */
export declare const ValuationHistorySchema: z.ZodObject<{
    chapter: z.ZodArray<z.ZodType<{
        detail: string;
        from: string;
        headline: string;
        kind: string;
        title: string;
        to: string;
    }, import("./chapter.ts").ValuationChapterSchemaInput, z.core.$ZodTypeInternals<{
        detail: string;
        from: string;
        headline: string;
        kind: string;
        title: string;
        to: string;
    }, import("./chapter.ts").ValuationChapterSchemaInput>>>;
    ipoProspectusValuation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        amount: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        bandUsd: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        }, z.core.$strip>>>;
        basis: z.ZodUnion<readonly [z.ZodEnum<{
            MARKET_CAP: "MARKET_CAP";
            POST_MONEY: "POST_MONEY";
            PRE_MONEY: "PRE_MONEY";
            PROSPECTUS_IMPLIED_MARKET_CAP: "PROSPECTUS_IMPLIED_MARKET_CAP";
            REPORTED_ASSUMED_POST: "REPORTED_ASSUMED_POST";
            VALUATION_CAP: "VALUATION_CAP";
        }>, z.ZodString]> & {
            enum: {
                MARKET_CAP: "MARKET_CAP";
                POST_MONEY: "POST_MONEY";
                PRE_MONEY: "PRE_MONEY";
                PROSPECTUS_IMPLIED_MARKET_CAP: "PROSPECTUS_IMPLIED_MARKET_CAP";
                REPORTED_ASSUMED_POST: "REPORTED_ASSUMED_POST";
                VALUATION_CAP: "VALUATION_CAP";
            };
        };
        confidence: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        dataset: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            description: z.ZodString;
            periodEnd: z.ZodString;
            periodStart: z.ZodString;
            sampleCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        }, z.core.$strip>>>;
        detailId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        evidence: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
            band: {
                maxBound?: number | null | undefined;
                minBound?: number | null | undefined;
                p1?: number | null | undefined;
                p10: number;
                p25: number;
                p5?: number | null | undefined;
                p50: number;
                p75: number;
                p90: number;
                p95?: number | null | undefined;
                p99?: number | null | undefined;
            };
            companyPath?: {
                earlier?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
                later?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
            } | null | undefined;
            dataset: {
                description: string;
                periodEnd: string;
                periodStart: string;
                sampleCount?: number | null | undefined;
            };
            evidenceClass?: string | null | undefined;
            kind: string;
            sourceType?: string | null | undefined;
            stakeForStage?: {
                stage: "angel" | "preseed" | "sA" | "sB" | "sC" | "sD" | "sE" | "sF+" | "seed";
                stakeP10: number;
                stakeP50: number;
                stakeP90: number;
            } | null | undefined;
            tail: "CALCULATED" | "MEASURED";
            weight: number;
        }, import("./evidence.ts").ValuationEvidenceSchemaInput, z.core.$ZodTypeInternals<{
            band: {
                maxBound?: number | null | undefined;
                minBound?: number | null | undefined;
                p1?: number | null | undefined;
                p10: number;
                p25: number;
                p5?: number | null | undefined;
                p50: number;
                p75: number;
                p90: number;
                p95?: number | null | undefined;
                p99?: number | null | undefined;
            };
            companyPath?: {
                earlier?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
                later?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
            } | null | undefined;
            dataset: {
                description: string;
                periodEnd: string;
                periodStart: string;
                sampleCount?: number | null | undefined;
            };
            evidenceClass?: string | null | undefined;
            kind: string;
            sourceType?: string | null | undefined;
            stakeForStage?: {
                stage: "angel" | "preseed" | "sA" | "sB" | "sC" | "sD" | "sE" | "sF+" | "seed";
                stakeP10: number;
                stakeP50: number;
                stakeP90: number;
            } | null | undefined;
            tail: "CALCULATED" | "MEASURED";
            weight: number;
        }, import("./evidence.ts").ValuationEvidenceSchemaInput>>>>>;
        financialInstrumentType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            Bond: "Bond";
            "Common Stock": "Common Stock";
            "Convertible Note": "Convertible Note";
            Grant: "Grant";
            Loan: "Loan";
            "Other Debt": "Other Debt";
            "Other Equity": "Other Equity";
            "Preferred Stock": "Preferred Stock";
            SAFE: "SAFE";
            Token: "Token";
        }>>>;
        fundraiseTransactionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        nature: z.ZodUnion<readonly [z.ZodEnum<{
            ESTIMATED: "ESTIMATED";
            MARKET: "MARKET";
            REPORTED: "REPORTED";
        }>, z.ZodString]> & {
            enum: {
                ESTIMATED: "ESTIMATED";
                MARKET: "MARKET";
                REPORTED: "REPORTED";
            };
        };
        notEstimatedReason: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            FUTURE_DATE: "FUTURE_DATE";
            MISSING_DATE: "MISSING_DATE";
            NOT_A_PRICED_EQUITY_ROUND: "NOT_A_PRICED_EQUITY_ROUND";
            NO_AMOUNT_OR_NEIGHBOR: "NO_AMOUNT_OR_NEIGHBOR";
            NO_SUPPORTED_EVIDENCE: "NO_SUPPORTED_EVIDENCE";
            RANGE_TOO_WIDE: "RANGE_TOO_WIDE";
            UNSUPPORTED_CURRENCY: "UNSUPPORTED_CURRENCY";
        }>, z.ZodString]> & {
            enum: {
                FUTURE_DATE: "FUTURE_DATE";
                MISSING_DATE: "MISSING_DATE";
                NOT_A_PRICED_EQUITY_ROUND: "NOT_A_PRICED_EQUITY_ROUND";
                NO_AMOUNT_OR_NEIGHBOR: "NO_AMOUNT_OR_NEIGHBOR";
                NO_SUPPORTED_EVIDENCE: "NO_SUPPORTED_EVIDENCE";
                RANGE_TOO_WIDE: "RANGE_TOO_WIDE";
                UNSUPPORTED_CURRENCY: "UNSUPPORTED_CURRENCY";
            };
        }>>;
        plotDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
        postMoneyUsd: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            recordedAt: z.ZodISODateTime;
            sourceDetail: z.ZodString;
        }, z.core.$strip>>>;
        roundLabel: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            Accelerator: "Accelerator";
            Acquisition: "Acquisition";
            Angel: "Angel";
            Bankruptcy: "Bankruptcy";
            "Bankruptcy (Administration)": "Bankruptcy (Administration)";
            "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
            "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
            "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
            "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
            "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
            "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
            "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
            Bridge: "Bridge";
            "Convertible Note": "Convertible Note";
            "Corporate Round": "Corporate Round";
            Debt: "Debt";
            "Equity Crowdfunding": "Equity Crowdfunding";
            "Fund Close": "Fund Close";
            Grant: "Grant";
            IPO: "IPO";
            "Initial Coin Offering": "Initial Coin Offering";
            "Late Stage Private": "Late Stage Private";
            "Non-Equity Assistance": "Non-Equity Assistance";
            "Post IPO": "Post IPO";
            "Post IPO Debt": "Post IPO Debt";
            "Post IPO Equity": "Post IPO Equity";
            "Post IPO Secondary": "Post IPO Secondary";
            "Pre-Seed": "Pre-Seed";
            "Pre-Series A": "Pre-Series A";
            "Pre-Series B": "Pre-Series B";
            "Pre-Series C": "Pre-Series C";
            "Pre-Series D": "Pre-Series D";
            "Pre-Series E": "Pre-Series E";
            "Private Equity": "Private Equity";
            "Private Placement": "Private Placement";
            "Product Crowdfunding": "Product Crowdfunding";
            Public: "Public";
            "Rights Issue": "Rights Issue";
            SAFE: "SAFE";
            "Secondary Market": "Secondary Market";
            Seed: "Seed";
            "Series A": "Series A";
            "Series B": "Series B";
            "Series C": "Series C";
            "Series D": "Series D";
            "Series E": "Series E";
            "Series F": "Series F";
            "Series G": "Series G";
            "Series H": "Series H";
            "Series I": "Series I";
            "Series J": "Series J";
            "Series K": "Series K";
            "Series L": "Series L";
            "Series M": "Series M";
            "Series N": "Series N";
            "Series O": "Series O";
            "Series P": "Series P";
            "Series Q": "Series Q";
            "Series R": "Series R";
            "Series S": "Series S";
            "Series T": "Series T";
            "Series U": "Series U";
            "Series Unknown": "Series Unknown";
            "Series V": "Series V";
            "Series W": "Series W";
            "Series X": "Series X";
            "Series Y": "Series Y";
            "Series Z": "Series Z";
            "Take Private": "Take Private";
            Undisclosed: "Undisclosed";
        }>, z.ZodString]> & {
            enum: {
                Accelerator: "Accelerator";
                Acquisition: "Acquisition";
                Angel: "Angel";
                Bankruptcy: "Bankruptcy";
                "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                Bridge: "Bridge";
                "Convertible Note": "Convertible Note";
                "Corporate Round": "Corporate Round";
                Debt: "Debt";
                "Equity Crowdfunding": "Equity Crowdfunding";
                "Fund Close": "Fund Close";
                Grant: "Grant";
                IPO: "IPO";
                "Initial Coin Offering": "Initial Coin Offering";
                "Late Stage Private": "Late Stage Private";
                "Non-Equity Assistance": "Non-Equity Assistance";
                "Post IPO": "Post IPO";
                "Post IPO Debt": "Post IPO Debt";
                "Post IPO Equity": "Post IPO Equity";
                "Post IPO Secondary": "Post IPO Secondary";
                "Pre-Seed": "Pre-Seed";
                "Pre-Series A": "Pre-Series A";
                "Pre-Series B": "Pre-Series B";
                "Pre-Series C": "Pre-Series C";
                "Pre-Series D": "Pre-Series D";
                "Pre-Series E": "Pre-Series E";
                "Private Equity": "Private Equity";
                "Private Placement": "Private Placement";
                "Product Crowdfunding": "Product Crowdfunding";
                Public: "Public";
                "Rights Issue": "Rights Issue";
                SAFE: "SAFE";
                "Secondary Market": "Secondary Market";
                Seed: "Seed";
                "Series A": "Series A";
                "Series B": "Series B";
                "Series C": "Series C";
                "Series D": "Series D";
                "Series E": "Series E";
                "Series F": "Series F";
                "Series G": "Series G";
                "Series H": "Series H";
                "Series I": "Series I";
                "Series J": "Series J";
                "Series K": "Series K";
                "Series L": "Series L";
                "Series M": "Series M";
                "Series N": "Series N";
                "Series O": "Series O";
                "Series P": "Series P";
                "Series Q": "Series Q";
                "Series R": "Series R";
                "Series S": "Series S";
                "Series T": "Series T";
                "Series U": "Series U";
                "Series Unknown": "Series Unknown";
                "Series V": "Series V";
                "Series W": "Series W";
                "Series X": "Series X";
                "Series Y": "Series Y";
                "Series Z": "Series Z";
                "Take Private": "Take Private";
                Undisclosed: "Undisclosed";
            };
        }>>;
        secondarySale: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        sourceKind: z.ZodUnion<readonly [z.ZodEnum<{
            FUNDRAISE_ROUND: "FUNDRAISE_ROUND";
            IPO_PROSPECTUS: "IPO_PROSPECTUS";
            MODEL_COMPANY_PATH: "MODEL_COMPANY_PATH";
            MODEL_PUBLIC_COMP: "MODEL_PUBLIC_COMP";
            MODEL_SAFE_CAP: "MODEL_SAFE_CAP";
            MODEL_STAKE_FOR_STAGE: "MODEL_STAKE_FOR_STAGE";
            RESEARCH_DETAIL: "RESEARCH_DETAIL";
            STOCK_MARKET: "STOCK_MARKET";
        }>, z.ZodString]> & {
            enum: {
                FUNDRAISE_ROUND: "FUNDRAISE_ROUND";
                IPO_PROSPECTUS: "IPO_PROSPECTUS";
                MODEL_COMPANY_PATH: "MODEL_COMPANY_PATH";
                MODEL_PUBLIC_COMP: "MODEL_PUBLIC_COMP";
                MODEL_SAFE_CAP: "MODEL_SAFE_CAP";
                MODEL_STAKE_FOR_STAGE: "MODEL_STAKE_FOR_STAGE";
                RESEARCH_DETAIL: "RESEARCH_DETAIL";
                STOCK_MARKET: "STOCK_MARKET";
            };
        };
    }, z.core.$strip>>>;
    link: z.ZodArray<z.ZodType<{
        annualGrowthPct?: number | null | undefined;
        method: string;
        sample: {
            date: string;
            highUsd: number;
            lowUsd: number;
            valueUsd: number;
        }[];
    }, import("./history-link.ts").ValuationHistoryLinkSchemaInput, z.core.$ZodTypeInternals<{
        annualGrowthPct?: number | null | undefined;
        method: string;
        sample: {
            date: string;
            highUsd: number;
            lowUsd: number;
            valueUsd: number;
        }[];
    }, import("./history-link.ts").ValuationHistoryLinkSchemaInput>>>;
    market: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        close: z.ZodArray<z.ZodType<{
            date: string;
            priceUsd: number;
            valueText: string;
            valueUsd: number;
        }, import("./market-close.ts").ValuationMarketCloseSchemaInput, z.core.$ZodTypeInternals<{
            date: string;
            priceUsd: number;
            valueText: string;
            valueUsd: number;
        }, import("./market-close.ts").ValuationMarketCloseSchemaInput>>>;
        listedOn: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
        sharesAsOf: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
        sharesOutstanding: z.ZodNumber;
        ticker: z.ZodString;
    }, z.core.$strip>>>;
    note: z.ZodString;
    point: z.ZodArray<z.ZodType<{
        date: string;
        fundraiseTransactionId?: string | null | undefined;
        highUsd?: number | null | undefined;
        kind: string;
        lowUsd?: number | null | undefined;
        plotDate: string;
        secondarySale?: boolean | null | undefined;
        valueText: string;
        valueUsd: number;
    }, import("./history-point.ts").ValuationHistoryPointSchemaInput, z.core.$ZodTypeInternals<{
        date: string;
        fundraiseTransactionId?: string | null | undefined;
        highUsd?: number | null | undefined;
        kind: string;
        lowUsd?: number | null | undefined;
        plotDate: string;
        secondarySale?: boolean | null | undefined;
        valueText: string;
        valueUsd: number;
    }, import("./history-point.ts").ValuationHistoryPointSchemaInput>>>;
}, z.core.$strip>;
export interface ValuationHistorySchemaInput extends z.input<typeof ValuationHistorySchema> {
}
export type ValuationHistory = z.infer<typeof ValuationHistorySchema>;
