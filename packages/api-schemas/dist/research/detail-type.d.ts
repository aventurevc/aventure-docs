import { z } from "zod/v4";
declare const ResearchDetailTypeSchemaDefinition: z.ZodObject<{
    allowedToken: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    appliesToType: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodEnum<{
        "Business Line": "Business Line";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        Organization: "Organization";
        Product: "Product";
        Service: "Service";
    }>>>>;
    curated: z.ZodBoolean;
    label: z.ZodString;
    range: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        max: z.ZodNumber;
        min: z.ZodNumber;
    }, z.core.$strip>>>;
    targetPath: z.ZodString;
    timeSeries: z.ZodBoolean;
    typeValue: z.ZodString;
    valueShape: z.ZodUnion<readonly [z.ZodEnum<{
        acceleratorParticipation: "acceleratorParticipation";
        enumeratedToken: "enumeratedToken";
        freeText: "freeText";
        isoCurrencyCode: "isoCurrencyCode";
        monetaryFlow: "monetaryFlow";
        monetaryFlowOverPeriod: "monetaryFlowOverPeriod";
        monetaryStock: "monetaryStock";
        numericCount: "numericCount";
        numericCountOrRange: "numericCountOrRange";
        numericGrowthRate: "numericGrowthRate";
        numericRatio: "numericRatio";
        numericScore: "numericScore";
        targetDateAbsolute: "targetDateAbsolute";
    }>, z.ZodString]> & {
        enum: {
            acceleratorParticipation: "acceleratorParticipation";
            enumeratedToken: "enumeratedToken";
            freeText: "freeText";
            isoCurrencyCode: "isoCurrencyCode";
            monetaryFlow: "monetaryFlow";
            monetaryFlowOverPeriod: "monetaryFlowOverPeriod";
            monetaryStock: "monetaryStock";
            numericCount: "numericCount";
            numericCountOrRange: "numericCountOrRange";
            numericGrowthRate: "numericGrowthRate";
            numericRatio: "numericRatio";
            numericScore: "numericScore";
            targetDateAbsolute: "targetDateAbsolute";
        };
    };
    valueType: z.ZodEnum<{
        date: "date";
        monetary: "monetary";
        numeric: "numeric";
        percentage: "percentage";
        text: "text";
    }>;
    writeHint: z.ZodString;
}, z.core.$strip>;
type ResearchDetailTypeDefinition = z.infer<typeof ResearchDetailTypeSchemaDefinition>;
export interface ResearchDetailTypeSchemaInput extends z.input<typeof ResearchDetailTypeSchemaDefinition> {
}
/**
 * Research detail type published for API, CLI, and MCP help
 *
 * @openapiSchema ResearchDetailType
 * @contractShape research.detail-type
 * @contractRole canonical
 */
export declare const ResearchDetailTypeSchema: z.ZodType<ResearchDetailTypeDefinition, ResearchDetailTypeSchemaInput>;
export type ResearchDetailType = z.infer<typeof ResearchDetailTypeSchema>;
export {};
