import { z } from "zod/v4";
declare const ProseViolationSchemaDefinition: z.ZodObject<{
    claim: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    field: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    fix: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    overridable: z.ZodBoolean;
    passage: z.ZodString;
    problem: z.ZodUnion<readonly [z.ZodEnum<{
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
    reason: z.ZodString;
    supportedWording: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    unsupportedSpan: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
}, z.core.$strip>;
type ProseViolationDefinition = z.infer<typeof ProseViolationSchemaDefinition>;
export interface ProseViolationSchemaInput extends z.input<typeof ProseViolationSchemaDefinition> {
}
/**
 * One rejected passage and one problem it shows; a passage with several problems appears once per problem.
 *
 * @openapiSchema ProseViolation
 * @standardProblemResponse
 * @contractShape prose.violation
 * @contractRole canonical
 */
export declare const ProseViolationSchema: z.ZodType<ProseViolationDefinition, ProseViolationSchemaInput>;
export type ProseViolation = z.infer<typeof ProseViolationSchema>;
export {};
