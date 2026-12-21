import { z } from "zod/v4";
/**
 * fixError corrects wrong or missing details; removeNonPublicDetail removes details the caller asserts are not public anywhere else
 *
 * @openapiSchema RecordCorrectionKind
 * @contractShape record.correction-kind
 * @contractRole canonical
 */
export declare const RecordCorrectionKindSchema: z.ZodEnum<{
    fixError: "fixError";
    removeNonPublicDetail: "removeNonPublicDetail";
}>;
export type RecordCorrectionKind = z.infer<typeof RecordCorrectionKindSchema>;
