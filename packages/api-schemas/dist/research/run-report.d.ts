import { z } from "zod/v4";
/**
 * Written research with evidence for each paragraph
 *
 * @openapiSchema ResearchRunReport
 * @contractShape research.run-report
 * @contractRole canonical
 */
export declare const ResearchRunReportSchema: z.ZodObject<{
    compensationRequiresPro: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    paragraph: z.ZodArray<z.ZodType<{
        companyId?: string | null | undefined;
        containsPersonalCompensation?: boolean | null | undefined;
        heading?: string | null | undefined;
        source: {
            quote: string;
            sourceDocumentId?: string | null | undefined;
            title?: string | null | undefined;
            url: string;
        }[];
        text: string;
    }, import("./run-report-paragraph.ts").ResearchRunReportParagraphSchemaInput, z.core.$ZodTypeInternals<{
        companyId?: string | null | undefined;
        containsPersonalCompensation?: boolean | null | undefined;
        heading?: string | null | undefined;
        source: {
            quote: string;
            sourceDocumentId?: string | null | undefined;
            title?: string | null | undefined;
            url: string;
        }[];
        text: string;
    }, import("./run-report-paragraph.ts").ResearchRunReportParagraphSchemaInput>>>;
}, z.core.$strip>;
export interface ResearchRunReportSchemaInput extends z.input<typeof ResearchRunReportSchema> {
}
export type ResearchRunReport = z.infer<typeof ResearchRunReportSchema>;
