// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamRelationshipImportDispositionSchemaKnownMembers = z.enum([
    "CREATED",
    "WOULD_CREATE",
    "MATCHED_EXISTING",
    "WOULD_UPDATE",
    "UPDATED",
    "SKIPPED_DUPLICATE",
    "INVALID",
]);
/**
 * Per-entry resolution outcome during bulk portfolio import.
 *
 * @openapiSchema TeamRelationshipImportDisposition
 * @contractShape team.relationship-import-disposition
 * @contractRole canonical
 */
export const TeamRelationshipImportDispositionSchema = Object.assign(z.union([TeamRelationshipImportDispositionSchemaKnownMembers, z.string()]), { enum: TeamRelationshipImportDispositionSchemaKnownMembers.enum });
/**
 * @deprecated Use TeamRelationshipImportDispositionSchema instead.
 * @openapiSchema TeamRelationshipImportDisposition
 * @contractShape team.relationship-import-disposition
 * @contractRole projection
 */
export { TeamRelationshipImportDispositionSchema as PortfolioCompanyBatchDispositionSchema, };
