import { z } from "zod/v4";
/**
 * Read-only profile status derived from stored kind, ownership, operating status, and a Business Line's proven public controlling parent. Funding stage stays on enrichment.fundingDetail.stage.
 *
 * @openapiSchema EntityProfileStatus
 * @contractShape entity.profile-status
 * @contractRole canonical
 */
export declare const EntityProfileStatusSchema: z.ZodObject<{
    headline: z.ZodUnion<readonly [z.ZodEnum<{
        Acquired: "Acquired";
        "Acquired Subsidiary": "Acquired Subsidiary";
        "Business Line": "Business Line";
        Closed: "Closed";
        "Closed (Acquihire)": "Closed (Acquihire)";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        Inactive: "Inactive";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        "Private company": "Private company";
        Product: "Product";
        Public: "Public";
        "Public company": "Public company";
        Service: "Service";
    }>, z.ZodString]> & {
        enum: {
            Acquired: "Acquired";
            "Acquired Subsidiary": "Acquired Subsidiary";
            "Business Line": "Business Line";
            Closed: "Closed";
            "Closed (Acquihire)": "Closed (Acquihire)";
            Company: "Company";
            Fund: "Fund";
            Government: "Government";
            Inactive: "Inactive";
            "Investment Firm": "Investment Firm";
            Nonprofit: "Nonprofit";
            "Private company": "Private company";
            Product: "Product";
            Public: "Public";
            "Public company": "Public company";
            Service: "Service";
        };
    };
    isAcquired: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isClosed: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isTerminal: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
export interface EntityProfileStatusSchemaInput extends z.input<typeof EntityProfileStatusSchema> {
}
export type EntityProfileStatus = z.infer<typeof EntityProfileStatusSchema>;
