// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ClassificationJoinRegistrySchema } from "../classification/join-registry.js";
const StandardizedClassificationSchemaDefinition = z.object({
    /** Standardized category token. */
    category: z.string(),
    /** Id of this classification on the entity; null in catalog and search results. */
    classificationId: z.int().nullish(),
    /** Legacy numeric standardized code when present; does not establish codeText or edition. */
    code: z.int().nullish(),
    /** Exact source-stated code text; null is unrecorded, never reconstructed from code. */
    codeText: z.string().max(255).nullish(),
    /** Registry row creation timestamp. */
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    /** Source-stated codebook edition; null is unknown, never an assumed current edition. */
    edition: z.string().max(128).nullish(),
    /** Standardized classification id. */
    id: z.int(),
    /** Whether the entity's classification join is current; false retains historical context. Catalog and search reference rows are current by definition. */
    isCurrent: z.boolean().nullish(),
    /** Whether this is the entity's primary classification in this category. */
    isPrimary: z.boolean().nullish(),
    /** Hierarchy level when present. */
    level: z.int().nullish(),
    /** Name */
    name: z.string().max(255),
    /** Join registry this classification belongs to; pass it as registry when reading or changing the join by classificationId. */
    registry: ClassificationJoinRegistrySchema,
    /** Registry row update timestamp. */
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
});
/**
 * Industry or ownership classification from a standard taxonomy such as NAICS, SIC, or ISIC, with its category, code, and hierarchy level.
 *
 * @openapiSchema StandardizedClassification
 * @contractShape standardized.classification
 * @contractRole canonical
 */
export const StandardizedClassificationSchema = StandardizedClassificationSchemaDefinition;
