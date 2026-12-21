// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { RecordCorrectionKindSchema } from "./correction-kind.js";
const RecordCorrectionSchemaDefinition = z.object({
    /** What the correction asks for; omitted means fixError */
    kind: RecordCorrectionKindSchema.optional(),
    /** What is wrong or missing on the record, or, for removeNonPublicDetail, which details are not public, in plain language */
    note: z.string().max(2000).nullish(),
    /** Address to notify when the record is updated; required without a signed-in account, otherwise omit to use the caller's account email */
    notificationEmail: z.email().nullish(),
    /** The caller confirms each detail to remove is not public elsewhere on the internet or in public records, or that the note names the law that restricts publishing it; required true for removeNonPublicDetail */
    notPublicElsewhereConfirmed: z.boolean().optional(),
});
/**
 * Correction a caller suggests for one company or person record; aVenture records it as a contact-form submission and investigates it before changing the record.
 *
 * @openapiSchema RecordCorrection
 * @contractShape record.correction
 * @contractRole canonical
 */
export const RecordCorrectionSchema = RecordCorrectionSchemaDefinition;
