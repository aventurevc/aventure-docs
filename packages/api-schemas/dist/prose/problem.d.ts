import { z } from "zod/v4";
/**
 * Why a sentence or paragraph of entity text or a research snippet was rejected.
 *
 * @openapiSchema ProseProblem
 * @standardProblemResponse
 * @contractShape prose.problem
 * @contractRole canonical
 */
export declare const ProseProblemSchema: z.ZodUnion<readonly [z.ZodEnum<{
    analysis: "analysis";
    britishSpelling: "britishSpelling";
    chained: "chained";
    contact: "contact";
    disclaimer: "disclaimer";
    evidenceAuthority: "evidenceAuthority";
    factList: "factList";
    internalRepetition: "internalRepetition";
    legalSource: "legalSource";
    marketing: "marketing";
    markup: "markup";
    mojibake: "mojibake";
    promotionalClaim: "promotionalClaim";
    record: "record";
    source: "source";
    structured: "structured";
    temporal: "temporal";
    tense: "tense";
    textContract: "textContract";
    unsupported: "unsupported";
    voice: "voice";
}>, z.ZodString]> & {
    enum: {
        analysis: "analysis";
        britishSpelling: "britishSpelling";
        chained: "chained";
        contact: "contact";
        disclaimer: "disclaimer";
        evidenceAuthority: "evidenceAuthority";
        factList: "factList";
        internalRepetition: "internalRepetition";
        legalSource: "legalSource";
        marketing: "marketing";
        markup: "markup";
        mojibake: "mojibake";
        promotionalClaim: "promotionalClaim";
        record: "record";
        source: "source";
        structured: "structured";
        temporal: "temporal";
        tense: "tense";
        textContract: "textContract";
        unsupported: "unsupported";
        voice: "voice";
    };
};
export type ProseProblem = z.infer<typeof ProseProblemSchema>;
