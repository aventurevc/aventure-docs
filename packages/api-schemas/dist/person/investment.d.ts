import { z } from "zod/v4";
declare const PersonInvestmentSchemaDefinition: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    company: z.ZodType<{
        entity: {
            defaultCurrency?: string | null | undefined;
            foundedYear?: number | null | undefined;
            id: string;
            image: {
                hasOwnLogo?: boolean | null | undefined;
                isMonogram: boolean;
                logo?: string | null | undefined;
                logoSquare?: string | null | undefined;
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
            };
            lastModifiedAt?: string | null | undefined;
            nameAlias: {
                displayable?: boolean | null | undefined;
                name: string;
                type?: "alternativeDba" | "relatedLegal" | null | undefined;
            }[];
            nameBrand: string;
            nameLegal?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicId?: string | null | undefined;
            publicUrl?: string | null | undefined;
            sitemap?: {
                hasAcquisitions?: boolean | undefined;
                hasAnalysis: boolean;
                hasEmployees: boolean;
                hasFundraising: boolean;
                hasNews: boolean;
                productServiceSlug: string[];
            } | null | undefined;
            slug: string;
            typeRecord: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service";
            updatedAt?: string | null | undefined;
        };
        headquartersCity?: string | null | undefined;
        headquartersCountry?: string | null | undefined;
        headquartersRegion?: string | null | undefined;
        industry?: string | null | undefined;
    }, import("./invested-company.ts").PersonInvestedCompanySchemaInput, z.core.$ZodTypeInternals<{
        entity: {
            defaultCurrency?: string | null | undefined;
            foundedYear?: number | null | undefined;
            id: string;
            image: {
                hasOwnLogo?: boolean | null | undefined;
                isMonogram: boolean;
                logo?: string | null | undefined;
                logoSquare?: string | null | undefined;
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
            };
            lastModifiedAt?: string | null | undefined;
            nameAlias: {
                displayable?: boolean | null | undefined;
                name: string;
                type?: "alternativeDba" | "relatedLegal" | null | undefined;
            }[];
            nameBrand: string;
            nameLegal?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicId?: string | null | undefined;
            publicUrl?: string | null | undefined;
            sitemap?: {
                hasAcquisitions?: boolean | undefined;
                hasAnalysis: boolean;
                hasEmployees: boolean;
                hasFundraising: boolean;
                hasNews: boolean;
                productServiceSlug: string[];
            } | null | undefined;
            slug: string;
            typeRecord: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service";
            updatedAt?: string | null | undefined;
        };
        headquartersCity?: string | null | undefined;
        headquartersCountry?: string | null | undefined;
        headquartersRegion?: string | null | undefined;
        industry?: string | null | undefined;
    }, import("./invested-company.ts").PersonInvestedCompanySchemaInput>>;
    date: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    fundraiseTransaction: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        amountRaised: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        dateAnnounced: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodUUID;
        image: z.ZodType<{
            hasOwnLogo?: boolean | null | undefined;
            isMonogram: boolean;
            logo?: string | null | undefined;
            logoSquare?: string | null | undefined;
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
        investorCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        nameBrand: z.ZodString;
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
        status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        valuationPostMoney: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    fundraiseTransactionId: z.ZodUUID;
    id: z.ZodString;
    investmentDate: z.ZodISODateTime;
    investorAttribution: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        amountInvested: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        attributionType: z.ZodEnum<{
            direct: "direct";
            managedFund: "managedFund";
        }>;
        beneficialEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        fundManagerRelationshipId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        joinId: z.ZodUUID;
        leadInvestor: z.ZodBoolean;
        recordedEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        round: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            round: z.ZodUnion<readonly [z.ZodEnum<{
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
            };
        }, z.core.$strip>>>;
        transactionId: z.ZodUUID;
    }, z.core.$strip>>>;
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
}, z.core.$strip>;
type PersonInvestmentDefinition = z.infer<typeof PersonInvestmentSchemaDefinition>;
export interface PersonInvestmentSchemaInput extends z.input<typeof PersonInvestmentSchemaDefinition> {
}
/**
 * A person's investment in an entity's funding round
 *
 * @openapiSchema PersonInvestment
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/people/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/investors/people
 * @endpoint GET /v1/people/{personId}
 * @endpoint GET /v1/people/{personId}/investments
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/people/lookup-batch
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema PagePersonInvestmentSchema
 * @usedBySchema PersonDetailSchema
 * @contractShape person.investment
 * @contractRole canonical
 */
export declare const PersonInvestmentSchema: z.ZodType<PersonInvestmentDefinition, PersonInvestmentSchemaInput>;
export type PersonInvestment = z.infer<typeof PersonInvestmentSchema>;
export {};
//# sourceMappingURL=investment.d.ts.map