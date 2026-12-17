// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressSchema } from "../address/address.js";
import { EntityClassificationSchema } from "./classification.js";
import { EntityFundingDetailSchema } from "./funding-detail.js";
import { EntityTextBundleSchema } from "./text-bundle.js";
import { EntityUrlLinkSchema } from "./url-link.js";
const EntityEnrichmentSchemaDefinition = z.object({
    /** Current addresses. List rows carry bounded current locations for named roles, identification evidence, and card display, not every office or association history. Single-detail reads retain all current locations and their association history. Compact reads retain the headquarters within the page limit. Full-detail search carries only the headquarters row (headquartersAddressId); GET /v1/entities/{entityId}/addresses lists every row. */
    address: z.array(AddressSchema),
    /** Full profiles include historical editorial tags and current standardized codes. List and compact reads show current tags. Use GET /v1/entities/{entityId}/classifications?includeInactive=true for history. */
    classification: EntityClassificationSchema,
    /** Funding aggregate: enrichment.fundingDetail.totalRaisedUsd is the USD sum of recorded round amounts with available FX rates, not a complete lifetime total when round amounts or rates are missing. */
    fundingDetail: EntityFundingDetailSchema.nullish(),
    /** Operating headquarters address id: match enrichment.headquartersAddressId to enrichment.address[].id. Absent when no current dominant (operating) address is on record, even when a domicile (legal seat) exists. Deprecated isHq marks the legal seat, not the operating HQ. */
    headquartersAddressId: z.int().nullish(),
    /** When aVenture last verified that this entity runs no operating headquarters (a remote company); absent while a current operating headquarters is on record or no unexpired verification exists. */
    headquartersRemoteAsOf: z.iso.datetime({ offset: true }).nullish(),
    /** Unique publicly readable current primary controlling parent with current Public eligibility, for a Business Line only; null when not proven. Derived from the current parent or acquirer relationship, never a listing or Public ownership claim on this entity. */
    publicControllingParentId: z.uuid().nullish(),
    text: EntityTextBundleSchema,
    /** URL link filter values */
    urlLink: z.array(EntityUrlLinkSchema),
});
/**
 * Supplemental entity data — addresses, classification tags, funding, text content, and URL links
 *
 * @openapiSchema EntityEnrichment
 * @contractShape entity.enrichment
 * @contractRole canonical
 */
export const EntityEnrichmentSchema = EntityEnrichmentSchemaDefinition;
