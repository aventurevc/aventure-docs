// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFilterSchema } from "../entity/filter.js";
import { EntityPersonAssociationFilterSchema } from "../entity/person-association-filter.js";
import { InvestorActivityFilterSchema } from "../investor/activity-filter.js";
import { PersonAssociationTenureSchema } from "./association-tenure.js";
import { PersonListArrayFilterSchema } from "./list-array-filter.js";
/**
 * Filters for listing and searching people, used by the GET, POST, and batch people endpoints.
 *
 * @openapiSchema PersonFilter
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/directory/shared/slug/{slug}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/directory/exports
 * @endpoint POST /v1/directory/shared
 * @endpoint POST /v1/people/search
 * @endpoint POST /v1/research/runs
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/natural/people
 * @endpoint POST /v1/search/shared
 * @usedBySchema DirectoryExportMutationSchema
 * @usedBySchema PersonNaturalSearchSchema
 * @usedBySchema PersonSearchInterpretationSchema
 * @usedBySchema SearchInterpretationSchema
 * @usedBySchema SharedDirectoryMutationSchema
 * @usedBySchema SharedDirectorySchema
 * @contractShape person.filter
 * @contractRole canonical
 */
export const PersonFilterSchema = z.object({
    /** Require a second, independent association of the same person, AND-ed with the primary association constraints, e.g. a past employer. */
    additionalAssociation: EntityPersonAssociationFilterSchema.nullish(),
    /** Array and range filters */
    arrayFilter: PersonListArrayFilterSchema.optional(),
    /** Constraints on the associated entity, as on POST /v1/search/natural/entities: a person matches when an association (current by default; selectable with tenure) points at an entity matching every field and visible in entity listings, such as yearFoundedRange, hasFundraising, or fundraiseActivity.totalRaisedRange. Omit for no associated-entity constraint. */
    entityFilter: EntityFilterSchema.optional(),
    /** Associated entity UUID. */
    entityId: z.uuid().nullish(),
    /** Associated entity slug. */
    entitySlug: z.string().nullish(),
    /** Person first name. */
    firstName: z.string().nullish(),
    /** True selects people with a stored nonblank, non-monogram photo. False selects people with no photo or only a monogram. */
    hasRealPhoto: z.boolean().nullish(),
    /** Include addresses on each person */
    includeAddress: z.boolean().nullish(),
    /** Include URL links on each person */
    includeUrl: z.boolean().nullish(),
    /** Aggregate investor activity filters. */
    investorActivity: InvestorActivityFilterSchema.optional(),
    /** Legacy tenure filter; omit when selecting tenure explicitly. */
    isCurrent: z.boolean().nullish(),
    /** Person last name. */
    lastName: z.string().nullish(),
    /** Selects deal leads; requires investedCompany and round on POST /v1/people/search. */
    leadInvestorOnly: z.boolean().optional(),
    /** First-name initial. */
    letter: z.string().nullish(),
    /** Name eligibility independent of search; preserve it on replay. */
    nameQuery: z.string().nullish(),
    /** Specific person IDs; omit or use [] for no restriction. */
    personId: z.array(z.uuid()).max(200).optional(),
    /** Exact normalized match against a person's full name or slug. */
    personName: z.array(z.string()).optional(),
    /** Rank people who run the most prominent matching employers first, ahead of sort (founders and management, then other operators, then board seats). Applies only when entityId, entitySlug, arrayFilter.entityName, or the entityId, slug, entityName, or fundraiseActivity.investorEntityId or investorName of entityFilter or additionalAssociation.entityFilter names the employers. */
    rankByEmployer: z.boolean().nullish(),
    /** Associated entity role or title. */
    role: z.string().nullish(),
    /** Search keyword or phrase. Single characters valid; stop words rejected. */
    search: z.string().nullish(),
    /** Semantic person search phrase. A semantic page ranks a bounded nearest-neighbor window: totalElements counts the ranked candidates reachable through continuation, not every matching person. */
    semanticQuery: z.string().nullish(),
    /** Person workflow status. */
    status: z.string().nullish(),
    /** Tenure of the association title and employer match: CURRENT, PAST, or ANY. Omitted, titles match any tenure and employers current; isCurrent must agree. */
    tenure: PersonAssociationTenureSchema.nullish(),
});
//# sourceMappingURL=filter.js.map