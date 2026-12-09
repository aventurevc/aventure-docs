// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityAcquisitionStageSchemaKnownMembers = z.enum([
    "Acquisition",
    "Acquired",
    "Acquired Subsidiary",
]);
/**
 * Acquisition stage/status values used by acquisition APIs and fundraise rollups. Acquisition is neutral before operating-status change; Acquired Subsidiary is completed and still operating; Acquired is terminal or folded, including Closed (Acquihire).
 *
 * @openapiSchema EntityAcquisitionStage
 * @contractShape entity.acquisition-stage
 * @contractRole canonical
 */
export const EntityAcquisitionStageSchema = Object.assign(z.union([EntityAcquisitionStageSchemaKnownMembers, z.string()]), { enum: EntityAcquisitionStageSchemaKnownMembers.enum });
