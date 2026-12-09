import { z } from "zod/v4";
/**
 * Aggregate view of an entity's fundraising activity
 *
 * @openapiSchema EntityFundingDetail
 * @contractShape entity.funding-detail
 * @contractRole canonical
 */
export declare const EntityFundingDetailSchema: z.ZodObject<{
    applicability: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        NOT_APPLICABLE: "NOT_APPLICABLE";
        RECORDED: "RECORDED";
        UNKNOWN: "UNKNOWN";
    }>, z.ZodString]> & {
        enum: {
            NOT_APPLICABLE: "NOT_APPLICABLE";
            RECORDED: "RECORDED";
            UNKNOWN: "UNKNOWN";
        };
    }>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currentValuation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        amount: z.ZodString;
        asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        basis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            postMoney: "postMoney";
            preMoney: "preMoney";
            reported: "reported";
        }>>>;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        postMoneyUsd: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        referenceValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        source: z.ZodUnion<readonly [z.ZodEnum<{
            fundraiseRound: "fundraiseRound";
            researchDetail: "researchDetail";
        }>, z.ZodString]> & {
            enum: {
                fundraiseRound: "fundraiseRound";
                researchDetail: "researchDetail";
            };
        };
        sourceRef: z.ZodString;
    }, z.core.$strip>>>;
    disclosedStage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    disclosedStageTransactionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    fundingRoundCount: z.ZodInt;
    investorCount: z.ZodInt;
    latestValuation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    mostRecentAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    mostRecentDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    stage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        Acquired: "Acquired";
        "Acquired Subsidiary": "Acquired Subsidiary";
        Angel: "Angel";
        Bankrupt: "Bankrupt";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        "Late Stage Private": "Late Stage Private";
        Nonprofit: "Nonprofit";
        "Pre-Seed": "Pre-Seed";
        Public: "Public";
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
        "Series V": "Series V";
        "Series W": "Series W";
        "Series X": "Series X";
        "Series Y": "Series Y";
        "Series Z": "Series Z";
    }>, z.ZodString]> & {
        enum: {
            Acquired: "Acquired";
            "Acquired Subsidiary": "Acquired Subsidiary";
            Angel: "Angel";
            Bankrupt: "Bankrupt";
            Fund: "Fund";
            Government: "Government";
            "Investment Firm": "Investment Firm";
            "Late Stage Private": "Late Stage Private";
            Nonprofit: "Nonprofit";
            "Pre-Seed": "Pre-Seed";
            Public: "Public";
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
            "Series V": "Series V";
            "Series W": "Series W";
            "Series X": "Series X";
            "Series Y": "Series Y";
            "Series Z": "Series Z";
        };
    }>>;
    totalRaised: z.ZodNumber;
    totalRaisedAmountRoundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    totalRaisedRoundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    totalRaisedUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    totalRaisedUsdRoundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    unconvertedRoundCount: z.ZodInt;
}, z.core.$strip>;
export interface EntityFundingDetailSchemaInput extends z.input<typeof EntityFundingDetailSchema> {
}
export type EntityFundingDetail = z.infer<typeof EntityFundingDetailSchema>;
