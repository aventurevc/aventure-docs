import { z } from "zod/v4";
declare const InvestorPortfolioSectorSchemaDefinition: z.ZodObject<{
    industry: z.ZodIntersection<z.ZodType<{
        isCurrent?: boolean | null | undefined;
        isPrimary?: boolean | null | undefined;
        name: string;
        registry: string;
    }, import("../classification/classification.ts").ClassificationSchemaInput, z.core.$ZodTypeInternals<{
        isCurrent?: boolean | null | undefined;
        isPrimary?: boolean | null | undefined;
        name: string;
        registry: string;
    }, import("../classification/classification.ts").ClassificationSchemaInput>>, z.ZodObject<{
        bucket: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        classificationId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        id: z.ZodInt;
        isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        name: z.ZodString;
        slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        type: z.ZodString;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>;
    recipientCount: z.ZodInt;
}, z.core.$strip>;
type InvestorPortfolioSectorDefinition = z.infer<typeof InvestorPortfolioSectorSchemaDefinition>;
export interface InvestorPortfolioSectorSchemaInput extends z.input<typeof InvestorPortfolioSectorSchemaDefinition> {
}
/**
 * One exclusive primary editorial industry group.
 *
 * @openapiSchema InvestorPortfolioSector
 * @contractShape investor.portfolio-sector
 * @contractRole canonical
 */
export declare const InvestorPortfolioSectorSchema: z.ZodType<InvestorPortfolioSectorDefinition, InvestorPortfolioSectorSchemaInput>;
export type InvestorPortfolioSector = z.infer<typeof InvestorPortfolioSectorSchema>;
export {};
