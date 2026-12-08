import { z } from "zod/v4";
declare const EntityResearchDetailSchemaDefinition: z.ZodObject<{
    asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    currentEligible: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    decimalValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    derivedRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        asOfDate: z.ZodString;
        bucket: z.ZodEnum<{
            beyondTwoYears: "beyondTwoYears";
            pastDue: "pastDue";
            sixToTwelveMonths: "sixToTwelveMonths";
            threeToSixMonths: "threeToSixMonths";
            twelveToTwentyFourMonths: "twelveToTwentyFourMonths";
            withinThreeMonths: "withinThreeMonths";
        }>;
        monthsFromNow: z.ZodInt;
        targetDate: z.ZodISODateTime;
    }, z.core.$strip>>>;
    discreteValue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    entityId: z.ZodUUID;
    id: z.ZodInt;
    measurementBasis: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>>>;
    reportingScope: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    textValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    typeResearchDetail: z.ZodString;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    valueResearchDetail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    valueType: z.ZodEnum<{
        date: "date";
        monetary: "monetary";
        numeric: "numeric";
        percentage: "percentage";
        text: "text";
    }>;
}, z.core.$strip>;
type EntityResearchDetailDefinition = z.infer<typeof EntityResearchDetailSchemaDefinition>;
export interface EntityResearchDetailSchemaInput extends z.input<typeof EntityResearchDetailSchemaDefinition> {
}
/**
 * Research detail record for an entity.
 *
 * @openapiSchema EntityResearchDetail
 * @contractShape entity.research-detail
 * @contractRole canonical
 */
export declare const EntityResearchDetailSchema: z.ZodType<EntityResearchDetailDefinition, EntityResearchDetailSchemaInput>;
export type EntityResearchDetail = z.infer<typeof EntityResearchDetailSchema>;
export {};
