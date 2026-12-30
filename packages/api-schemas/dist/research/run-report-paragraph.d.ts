import { z } from "zod/v4";
declare const ResearchRunReportParagraphSchemaDefinition: z.ZodObject<{
    companyId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    containsPersonalCompensation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    heading: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    source: z.ZodArray<z.ZodType<{
        quote: string;
        sourceDocumentId?: string | null | undefined;
        title?: string | null | undefined;
        url: string;
    }, import("./run-report-source.ts").ResearchRunReportSourceSchemaInput, z.core.$ZodTypeInternals<{
        quote: string;
        sourceDocumentId?: string | null | undefined;
        title?: string | null | undefined;
        url: string;
    }, import("./run-report-source.ts").ResearchRunReportSourceSchemaInput>>>;
    text: z.ZodString;
}, z.core.$strip>;
type ResearchRunReportParagraphDefinition = z.infer<typeof ResearchRunReportParagraphSchemaDefinition>;
export interface ResearchRunReportParagraphSchemaInput extends z.input<typeof ResearchRunReportParagraphSchemaDefinition> {
}
/**
 * One paragraph and its supporting sources
 *
 * @openapiSchema ResearchRunReportParagraph
 * @contractShape research.run-report-paragraph
 * @contractRole canonical
 */
export declare const ResearchRunReportParagraphSchema: z.ZodType<ResearchRunReportParagraphDefinition, ResearchRunReportParagraphSchemaInput>;
export type ResearchRunReportParagraph = z.infer<typeof ResearchRunReportParagraphSchema>;
export {};
