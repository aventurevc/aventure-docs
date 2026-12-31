import { z } from "zod/v4";
/**
 * Producer or model that supplied a valuation observation.
 *
 * @openapiSchema ValuationObservationSourceKind
 * @contractShape valuation.observation-source-kind
 * @contractRole canonical
 */
export declare const ValuationObservationSourceKindSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type ValuationObservationSourceKind = z.infer<typeof ValuationObservationSourceKindSchema>;
