// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ResearchRunReportSourceSchema } from "./run-report-source.js";
const ResearchRunReportParagraphSchemaDefinition = z.object({
    /** Company linked to the report's person; omit for a section about the person */
    companyId: z.uuid().nullish(),
    /** Whether this paragraph, including its citations, contains personal compensation; absent on older reports */
    containsPersonalCompensation: z.boolean().nullish(),
    /** A section's one-to-three-word heading may repeat only on consecutive paragraphs with the same companyId; older reports omit it. */
    heading: z.string().min(1).max(60).nullish(),
    /** Sources supporting the claims in this paragraph */
    source: z.array(ResearchRunReportSourceSchema),
    /** Written finding */
    text: z.string(),
});
/**
 * One paragraph and its supporting sources
 *
 * @openapiSchema ResearchRunReportParagraph
 * @contractShape research.run-report-paragraph
 * @contractRole canonical
 */
export const ResearchRunReportParagraphSchema = ResearchRunReportParagraphSchemaDefinition;
