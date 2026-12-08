import { z } from "zod/v4";
declare const EntityFundraiseInvestorJoinSchemaDefinition: z.ZodObject<{
    amountInvested: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    createdAt: z.ZodISODateTime;
    financialInstrumentType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        Bond: "Bond";
        "Common Stock": "Common Stock";
        "Convertible Note": "Convertible Note";
        Grant: "Grant";
        Loan: "Loan";
        "Other Debt": "Other Debt";
        "Other Equity": "Other Equity";
        "Preferred Stock": "Preferred Stock";
        SAFE: "SAFE";
        Token: "Token";
    }>>>;
    id: z.ZodUUID;
    investor: z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>;
    investorName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    investorSlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    leadInvestor: z.ZodBoolean;
    publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>>>;
    transactionId: z.ZodUUID;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type EntityFundraiseInvestorJoinDefinition = z.infer<typeof EntityFundraiseInvestorJoinSchemaDefinition>;
export interface EntityFundraiseInvestorJoinSchemaInput extends z.input<typeof EntityFundraiseInvestorJoinSchemaDefinition> {
}
/**
 * One investor's participation in one funding round.
 *
 * @openapiSchema EntityFundraiseInvestorJoin
 * @contractShape entity.fundraise-investor-join
 * @contractRole canonical
 */
export declare const EntityFundraiseInvestorJoinSchema: z.ZodType<EntityFundraiseInvestorJoinDefinition, EntityFundraiseInvestorJoinSchemaInput>;
export type EntityFundraiseInvestorJoin = z.infer<typeof EntityFundraiseInvestorJoinSchema>;
export {};
