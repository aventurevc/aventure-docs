import { z } from "zod/v4";
/**
 * Profile headline derived from record kind, current market-standing ownership (Public or Private only), a Business Line's proven public controlling parent, and operating status. Never a funding stage. Render an unrecognized value verbatim.
 *
 * @openapiSchema EntityProfileHeadline
 * @contractShape entity.profile-headline
 * @contractRole canonical
 */
export declare const EntityProfileHeadlineSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type EntityProfileHeadline = z.infer<typeof EntityProfileHeadlineSchema>;
