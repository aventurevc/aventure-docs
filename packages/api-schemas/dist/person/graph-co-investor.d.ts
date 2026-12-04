import { z } from "zod/v4";
declare const PersonGraphCoInvestorSchemaDefinition: z.ZodObject<{
    overlapCount: z.ZodInt;
    person: z.ZodType<{
        isCurrent?: boolean | null | undefined;
        personId: string;
        personImage: {
            isMonogram: boolean;
            picture?: string | null | undefined;
            pictureVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        };
        personName: string;
        personSlug: string;
        titleName?: string | null | undefined;
    }, import("./graph-member.ts").PersonGraphMemberSchemaInput, z.core.$ZodTypeInternals<{
        isCurrent?: boolean | null | undefined;
        personId: string;
        personImage: {
            isMonogram: boolean;
            picture?: string | null | undefined;
            pictureVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        };
        personName: string;
        personSlug: string;
        titleName?: string | null | undefined;
    }, import("./graph-member.ts").PersonGraphMemberSchemaInput>>;
    round: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        Accelerator: "Accelerator";
        Acquisition: "Acquisition";
        Angel: "Angel";
        Bankruptcy: "Bankruptcy";
        "Bankruptcy (Administration)": "Bankruptcy (Administration)";
        "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
        "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
        "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
        "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
        "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
        "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
        "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
        Bridge: "Bridge";
        "Convertible Note": "Convertible Note";
        "Corporate Round": "Corporate Round";
        Debt: "Debt";
        "Equity Crowdfunding": "Equity Crowdfunding";
        "Fund Close": "Fund Close";
        Grant: "Grant";
        IPO: "IPO";
        "Initial Coin Offering": "Initial Coin Offering";
        "Late Stage Private": "Late Stage Private";
        "Non-Equity Assistance": "Non-Equity Assistance";
        "Post IPO": "Post IPO";
        "Post IPO Debt": "Post IPO Debt";
        "Post IPO Equity": "Post IPO Equity";
        "Post IPO Secondary": "Post IPO Secondary";
        "Pre-Seed": "Pre-Seed";
        "Pre-Series A": "Pre-Series A";
        "Pre-Series B": "Pre-Series B";
        "Pre-Series C": "Pre-Series C";
        "Pre-Series D": "Pre-Series D";
        "Pre-Series E": "Pre-Series E";
        "Private Equity": "Private Equity";
        "Private Placement": "Private Placement";
        "Product Crowdfunding": "Product Crowdfunding";
        Public: "Public";
        "Rights Issue": "Rights Issue";
        SAFE: "SAFE";
        "Secondary Market": "Secondary Market";
        Seed: "Seed";
        "Series A": "Series A";
        "Series B": "Series B";
        "Series C": "Series C";
        "Series D": "Series D";
        "Series E": "Series E";
        "Series F": "Series F";
        "Series G": "Series G";
        "Series H": "Series H";
        "Series I": "Series I";
        "Series J": "Series J";
        "Series K": "Series K";
        "Series L": "Series L";
        "Series M": "Series M";
        "Series N": "Series N";
        "Series O": "Series O";
        "Series P": "Series P";
        "Series Q": "Series Q";
        "Series R": "Series R";
        "Series S": "Series S";
        "Series T": "Series T";
        "Series U": "Series U";
        "Series Unknown": "Series Unknown";
        "Series V": "Series V";
        "Series W": "Series W";
        "Series X": "Series X";
        "Series Y": "Series Y";
        "Series Z": "Series Z";
        "Take Private": "Take Private";
        Undisclosed: "Undisclosed";
    }>, z.ZodString]> & {
        enum: {
            Accelerator: "Accelerator";
            Acquisition: "Acquisition";
            Angel: "Angel";
            Bankruptcy: "Bankruptcy";
            "Bankruptcy (Administration)": "Bankruptcy (Administration)";
            "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
            "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
            "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
            "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
            "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
            "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
            "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
            Bridge: "Bridge";
            "Convertible Note": "Convertible Note";
            "Corporate Round": "Corporate Round";
            Debt: "Debt";
            "Equity Crowdfunding": "Equity Crowdfunding";
            "Fund Close": "Fund Close";
            Grant: "Grant";
            IPO: "IPO";
            "Initial Coin Offering": "Initial Coin Offering";
            "Late Stage Private": "Late Stage Private";
            "Non-Equity Assistance": "Non-Equity Assistance";
            "Post IPO": "Post IPO";
            "Post IPO Debt": "Post IPO Debt";
            "Post IPO Equity": "Post IPO Equity";
            "Post IPO Secondary": "Post IPO Secondary";
            "Pre-Seed": "Pre-Seed";
            "Pre-Series A": "Pre-Series A";
            "Pre-Series B": "Pre-Series B";
            "Pre-Series C": "Pre-Series C";
            "Pre-Series D": "Pre-Series D";
            "Pre-Series E": "Pre-Series E";
            "Private Equity": "Private Equity";
            "Private Placement": "Private Placement";
            "Product Crowdfunding": "Product Crowdfunding";
            Public: "Public";
            "Rights Issue": "Rights Issue";
            SAFE: "SAFE";
            "Secondary Market": "Secondary Market";
            Seed: "Seed";
            "Series A": "Series A";
            "Series B": "Series B";
            "Series C": "Series C";
            "Series D": "Series D";
            "Series E": "Series E";
            "Series F": "Series F";
            "Series G": "Series G";
            "Series H": "Series H";
            "Series I": "Series I";
            "Series J": "Series J";
            "Series K": "Series K";
            "Series L": "Series L";
            "Series M": "Series M";
            "Series N": "Series N";
            "Series O": "Series O";
            "Series P": "Series P";
            "Series Q": "Series Q";
            "Series R": "Series R";
            "Series S": "Series S";
            "Series T": "Series T";
            "Series U": "Series U";
            "Series Unknown": "Series Unknown";
            "Series V": "Series V";
            "Series W": "Series W";
            "Series X": "Series X";
            "Series Y": "Series Y";
            "Series Z": "Series Z";
            "Take Private": "Take Private";
            Undisclosed: "Undisclosed";
        };
    }>>;
    sharedEntity: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        id: z.ZodUUID;
        image: z.ZodType<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
            logoSquareHash?: string | null | undefined;
            logoSquareVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            logoVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        }, import("../entity/image.ts").EntityImageSchemaInput, z.core.$ZodTypeInternals<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
            logoSquareHash?: string | null | undefined;
            logoSquareVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            logoVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
        }, import("../entity/image.ts").EntityImageSchemaInput>>;
        lastModifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        nameAlias: z.ZodArray<z.ZodObject<{
            displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            name: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                alternativeDba: "alternativeDba";
                relatedLegal: "relatedLegal";
            }>>>;
        }, z.core.$strip>>;
        nameBrand: z.ZodString;
        nameLegal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        operatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        sitemap: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
            hasAnalysis: z.ZodBoolean;
            hasEmployees: z.ZodBoolean;
            hasFundraising: z.ZodBoolean;
            hasNews: z.ZodBoolean;
            productServiceSlug: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>>;
        slug: z.ZodString;
        typeRecord: z.ZodEnum<{
            "Business Line": "Business Line";
            Company: "Company";
            Fund: "Fund";
            Government: "Government";
            "Investment Firm": "Investment Firm";
            Nonprofit: "Nonprofit";
            Organization: "Organization";
            Product: "Product";
            Service: "Service";
        }>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>>;
    transactionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type PersonGraphCoInvestorDefinition = z.infer<typeof PersonGraphCoInvestorSchemaDefinition>;
export interface PersonGraphCoInvestorSchemaInput extends z.input<typeof PersonGraphCoInvestorSchemaDefinition> {
}
/**
 * Person who co-invested with the subject, with the shared context
 *
 * @openapiSchema PersonGraphCoInvestor
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/people/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/investors/people
 * @endpoint GET /v1/people/{personId}
 * @endpoint GET /v1/people/{personId}/graph
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/people/lookup-batch
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema PersonGraphSchema
 * @contractShape person.graph-co-investor
 * @contractRole canonical
 */
export declare const PersonGraphCoInvestorSchema: z.ZodType<PersonGraphCoInvestorDefinition, PersonGraphCoInvestorSchemaInput>;
export type PersonGraphCoInvestor = z.infer<typeof PersonGraphCoInvestorSchema>;
export {};
//# sourceMappingURL=graph-co-investor.d.ts.map