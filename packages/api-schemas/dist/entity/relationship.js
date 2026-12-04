// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityComparisonSignalsSchema } from "./comparison-signals.js";
import { EntityCounterpartEvidenceSchema } from "./counterpart-evidence.js";
import { EntitySchema } from "./entity.js";
import { EntityPeerValuationSnapshotSchema } from "./peer-valuation-snapshot.js";
import { EntityProfileStatusSchema } from "./profile-status.js";
import { EntityResearchPublicSourceSchema } from "./research-public-source.js";
import { EntitySummarySignalsSchema } from "./summary-signals.js";
const EntityRelationshipSchemaDefinition = z.object({
    /** Source-stated effective date, preserving stored precision */
    asOf: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Bounded counterpart enrichment signals (short summary, industries, HQ, total raised USD, and latest employee count), populated when includeBuyerSignals=true. */
    buyerSignals: EntitySummarySignalsSchema.nullish(),
    /** Source-stated last month or day of an acceleratorParticipant cohort, at YYYY-MM or YYYY-MM-DD precision; asOf is the cohort start. Absent when the source states no end. */
    cohortEnd: z
        .string()
        .regex(/^(?!0000)[0-9]{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12][0-9]|3[01])(?:T(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9](?:\.[0-9]{1,9})?)?(?:Z|[+-](?:(?:0[0-9]|1[0-7]):[0-5][0-9]|18:00)))?)?)?$/)
        .nullish(),
    /** Competitive comparison signals for the joined entity when it is a product/service provider — sells-to, pricing model, ownership, funding, and website. Null for every other joined entity. Lets comparison surfaces render provider columns without a second per-provider fetch. */
    comparisonSignals: EntityComparisonSignalsSchema.nullish(),
    /** Underlying relationship edges folded into this grouped counterpart row when groupByCounterpart=true. */
    counterpartEvidence: z.array(EntityCounterpartEvidenceSchema).nullish(),
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    /** Relationship-specific detail. acceleratorParticipant rows use `batch=<label>`, or `program=<name>; batch=<label>` only for a distinct sub-program. program= never repeats the accelerator name or the batch, and batch= never contains the accelerator name — the row already points to the accelerator entity. */
    detail: z.string().nullish(),
    /** Joined entity on the other side of this relationship — read-only display projection. Writes name one endpoint in the URL path and the other in targetEntityId; the relationship type determines stored orientation. */
    entity: EntitySchema,
    /** Integer id of the relationship record, not an entity UUID */
    id: z.int().nullish(),
    /** Whether this relationship is current. Default relationship reads return only rows where isCurrent=true and isPrimary=true. */
    isCurrent: z.boolean().nullish(),
    /** Whether this relationship is the primary one shown. isCurrent=false or isPrimary=false hides the row from default relationship reads. */
    isPrimary: z.boolean().nullish(),
    /** Precomputed daily public market valuation snapshot for the joined entity when publicly quoted; absent on write responses and identity-only reads. */
    marketValuation: EntityPeerValuationSnapshotSchema.nullish(),
    /** All vendor offerings linked to this grouped counterpart when groupByCounterpart=true. */
    matchedOffering: z.array(EntitySchema).nullish(),
    /** When a customer relationship surfaces on a vendor through one of its productService offerings, that offering entity. Null when connected directly to the requested entity. */
    offering: EntitySchema.nullish(),
    /** Derived profile status of the joined entity, as its list and detail reads report it; absent on write responses, nested rows, and identity-only reads. */
    profileStatus: EntityProfileStatusSchema.nullish(),
    /** Published page behind this relationship, read from the provenance event that wrote it; absent for internal sources. */
    publicSource: EntityResearchPublicSourceSchema.nullish(),
    /** Nested relationships for the joined entity */
    get relationship() {
        return z.array(EntityRelationshipSchemaDefinition);
    },
    /** Canonical relationship type, one of: acceleratorParticipant, acquirer, affinity, calculated, comparablePeer, competingProductService, competitor, customer, franchisee, fundManagerFirm, parent, productService, serviceProvider, similarCompany, spinOffFrom, successor. Similarity endpoint rows use the stored relationship type when one exists and calculated when the row comes from similarity alone. */
    relationshipType: z.string(),
    /** Canonical source entity UUID stored on the relationship row. Compare with the requested entity id and `/v1/entities/relationships/types` sourceRole/targetRole to orient directional relationships such as parent. */
    sourceEntityId: z.uuid().nullish(),
    /** Canonical target entity UUID stored on the relationship row. Compare with the requested entity id and `/v1/entities/relationships/types` sourceRole/targetRole to orient directional relationships such as parent. */
    targetEntityId: z.uuid().nullish(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * A relationship between two entities, described from the requested entity toward the related one
 *
 * @openapiSchema EntityRelationship
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityDetailSchema
 * @usedBySchema EntityProductServiceOfferingSchema
 * @usedBySchema PageEntityRelationshipSchema
 * @contractShape entity.relationship
 * @contractRole canonical
 */
export const EntityRelationshipSchema = EntityRelationshipSchemaDefinition;
//# sourceMappingURL=relationship.js.map