import { z } from "zod/v4";
/**
 * Funding stage only, emitted by the entity fundraise rollup. The record headline is profileStatus.headline; the entity-type and operating-status members are deprecated as a headline and retire in a later contract change. Transaction classifications such as Debt, IPO, and Acquisition are not entity stages.
 *
 * @openapiSchema FundingStage
 * @contractShape funding.stage
 * @contractRole canonical
 */
export declare const FundingStageSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
};
export type FundingStage = z.infer<typeof FundingStageSchema>;
