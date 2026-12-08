// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AcceleratorParticipationFilterSchema } from "../accelerator/participation-filter.js";
import { EmployeeCountRangeSchema } from "../employee/count-range.js";
import { EntityFilterLogoOptionSchema } from "./filter-logo-option.js";
import { EntityFundraiseFilterCriteriaSchema } from "./fundraise-filter-criteria.js";
import { EntityListQualityGateSchema } from "./list-quality-gate.js";
import { EntityOperatingStatusSchema } from "./operating-status.js";
import { EntityTypeSchema } from "./type.js";
import { EntityUniqueIdFilterSchema } from "./unique-id-filter.js";
import { EntityUrlTypeSchema } from "./url-type.js";
import { IntRangeSchema } from "../int/range.js";
import { OperatingLocationFilterSchema } from "../operating/location-filter.js";
import { StandardizedClassificationFilterSchema } from "../standardized/classification-filter.js";
import { UrlMatchModeSchema } from "../url/match-mode.js";
/**
 * Entity list filters and saved-view query state including semantic entity search. semanticQuery executes on POST /v1/entities/search; saved views persist it for replay. Every other reused EntityFilter surface accepts the base EntityFilter, which omits semanticQuery. There is no query field: send free text describing the companies as semanticQuery, a word of a company's name, legal name, slug, or alias as textSearch, or a known company name as entityName.
 *
 * @openapiSchema EntityListFilter
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/directory/shared/slug/{slug}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/directory/exports
 * @endpoint POST /v1/directory/shared
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/research/runs
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/shared
 * @usedBySchema DirectoryExportMutationSchema
 * @usedBySchema SearchInterpretationSchema
 * @usedBySchema SharedDirectoryMutationSchema
 * @usedBySchema SharedDirectorySchema
 * @contractShape entity.list-filter
 * @contractRole canonical
 */
export const EntityListFilterSchema = z.strictObject({
    /** Accelerator brand or operator name. */
    acceleratorBrand: z.array(z.string()).optional(),
    /** Accelerator batch or cohort label. */
    acceleratorCohort: z.array(z.string()).optional(),
    /** Specific accelerator program name. */
    acceleratorName: z.array(z.string()).optional(),
    /** Match any exact accelerator/program/batch tuple on one primary row. */
    acceleratorParticipation: z.array(AcceleratorParticipationFilterSchema).optional(),
    /** Accelerator participation status. */
    acceleratorStatus: z.array(z.string()).optional(),
    /** Affinity provider organization names accepted by the companies list filter. Affinity rows are member -> provider; use provider names here, not member names. */
    affinity: z.array(z.string()).optional(),
    /** Rank terminal entities (Acquired, Closed, Closed (Acquihire), Inactive) after every other textSearch or semanticQuery match, ahead of relevance and sort, except that an exact textSearch name, slug, legal-name, or alias match of any status ranks ahead of every weaker match; omitted means true. false ranks them by relevance alone. Filter them out with operatingStatus or suppressNonOperating. */
    closedLast: z.boolean().optional(),
    /** Current workforce ranges; omitted matchMode is numeric-only. */
    employeeCountRange: z.array(EmployeeCountRangeSchema).optional(),
    /** Restrict results to entity IDs. */
    entityId: z.array(z.uuid()).optional(),
    /** Exact normalized match against entity brand, legal, or alias names. */
    entityName: z.array(z.string()).optional(),
    /** Filter by featured status. */
    featured: z.boolean().nullish(),
    /** Fundraise activity */
    fundraiseActivity: EntityFundraiseFilterCriteriaSchema.optional(),
    /** Filter to entities with fundraise activity. */
    hasFundraising: z.boolean().nullish(),
    /** Headquarters city values. */
    headquartersCity: z.array(z.string()).optional(),
    /** Headquarters country values. */
    headquartersCountry: z.array(z.string()).optional(),
    /** Headquarters state or region values. */
    headquartersState: z.array(z.string()).optional(),
    /** Industry classification values. */
    industry: z.array(z.string()).optional(),
    /** Opt in to Firms/Funds, a current source-stated investing mandate, or recorded non-grant direct/current-primary-managed investment participation. Omitted/false keeps legacy scope; explicit typeRecord intersects. Prose, legal form and missing funding establish nothing. */
    investorPopulation: z.boolean().nullish(),
    /** First letter of the display name. */
    letter: z.string().nullish(),
    /** Markets served, not HQ or offices. */
    location: z.array(z.string()).optional(),
    /** Logo sort priority. */
    logoOption: EntityFilterLogoOptionSchema.optional(),
    /** Main product classification values. */
    mainProduct: z.array(z.string()).optional(),
    /** When true, only operating companies or business lines with a real logo, founding year, and current headquarters that had notable activity in the last 48 hours. */
    noteworthyOnly: z.boolean().optional(),
    /** Filter by any current operating physical location (HQ, storefront, or franchise; excludes domicile-only). */
    operatingLocation: OperatingLocationFilterSchema.nullish(),
    /** Operating states; omit for all. */
    operatingStatus: z.array(EntityOperatingStatusSchema).optional(),
    /** Countries an entity is from: HQ or current origin address (not legal seat alone). */
    originCountry: z.array(z.string()).optional(),
    /** Associated person, matched by name. */
    person: z.array(z.string()).optional(),
    /** Portfolio-company headquarters city values. */
    portfolioHeadquartersCity: z.array(z.string()).optional(),
    /** Portfolio-company headquarters country values. */
    portfolioHeadquartersCountry: z.array(z.string()).optional(),
    /** Portfolio-company headquarters state or region values. */
    portfolioHeadquartersState: z.array(z.string()).optional(),
    /** Extra listing check. */
    qualityGate: EntityListQualityGateSchema.optional(),
    /** Rank most prominent first (funding, stage, headcount, momentum, recent news, investor breadth), ahead of sort: what best, top, or most promising mean. */
    rankByProminence: z.boolean().nullish(),
    /** Free-text semantic search phrase, this body's query text (there is no query field), such as "AI tools for dental clinics". For an existing-record name read, send this body's entityName field instead, compare the returned candidates' identity fields and evidenced URLs, then read the confirmed id. Search results are candidates, not identity verdicts; an empty result means no visible match for those filters, not permission to file. Use universal lookup (POST /v1/lookup) only when its possible filing effect is intended; it accepts name, not entityName. Executable on POST /v1/entities/search; saved views persist it for replay. A semantic page ranks a bounded nearest-neighbor window: totalElements counts the ranked candidates reachable through continuation, not every matching entity. */
    semanticQuery: z.string().nullish(),
    /** Restrict results to entity slugs. */
    slug: z
        .array(z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255))
        .optional(),
    /** Stage classification values. */
    stage: z.array(z.string()).optional(),
    /** Matches any one of these entries; combined with the other filters by AND. */
    standardizedClassification: z.array(StandardizedClassificationFilterSchema).max(20).optional(),
    /** Exclude public and acquired companies (including acquired subsidiaries); what startup means. Private companies at any round stay, as do companies without a recorded stage or operating status. */
    suppressLateStage: z.boolean().nullish(),
    /** Suppress entities with terminal operating status. */
    suppressNonOperating: z.boolean().nullish(),
    /** Suppress entities with zero or unknown USD total raised. */
    suppressZeroTotalRaised: z.boolean().nullish(),
    /** General classification tag values. */
    tag: z.array(z.string()).optional(),
    /** Non-blank company-identity search term: it matches only brand names, legal names, slugs, and name aliases (including near spellings of them), never descriptions, products, or topics. A topic, sector, or market word such as "climate" or "corporate card" returns no rows or name lookalikes here: filter by the industry, tag, mainProduct, or other classification fields, send the phrase as semanticQuery on POST /v1/entities/search, or ask natural search for company requests written in your own words or with multiple constraints. */
    textSearch: z.string().nullish(),
    /** Customer-type classification values. */
    typeCustomer: z.array(z.string()).optional(),
    /** Investor-type values. */
    typeInvestor: z.array(z.string()).optional(),
    /** Business-model values. */
    typeModel: z.array(z.string()).optional(),
    /** Ownership-model values. */
    typeOwnership: z.array(z.string()).optional(),
    /** Entity type filter. Organization expands to Company, Investment Firm, Nonprofit, Government, and Business Line; omit to include every entity type. */
    typeRecord: z.array(EntityTypeSchema).optional(),
    /** Regulatory-classification values. */
    typeRegulatory: z.array(z.string()).optional(),
    /** Revenue-model classification values. */
    typeRevenue: z.array(z.string()).optional(),
    /** Technology-used values. */
    typeTechnologyUsed: z.array(z.string()).optional(),
    /** Matches any listed registry identifier; combined with other filters by AND. */
    uniqueId: z.array(EntityUniqueIdFilterSchema).max(20).optional(),
    /** Current URL to match by normalized host and path. */
    url: z.string().nullish(),
    /** Current root domain to match when urlMatchMode=domain. */
    urlDomain: z.string().nullish(),
    /** URL matching mode: hostPath uses host and path; domain uses the root domain. Omitted, it is domain when urlDomain is set, else hostPath. */
    urlMatchMode: UrlMatchModeSchema.nullish(),
    /** Restrict URL matching to one URL type. */
    urlType: EntityUrlTypeSchema.nullish(),
    /** Inclusive founding-year ranges. */
    yearFoundedRange: z.array(IntRangeSchema).optional(),
});
//# sourceMappingURL=list-filter.js.map