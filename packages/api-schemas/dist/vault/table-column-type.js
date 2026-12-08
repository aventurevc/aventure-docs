// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableColumnTypeSchemaKnownMembers = z.enum([
    "TEXT",
    "NUMBER",
    "CURRENCY",
    "PERCENT",
    "INTEGER",
    "DATE",
    "BOOLEAN",
    "SELECT",
]);
/**
 * Structured cell value type for a table column.
 *
 * @openapiSchema VaultTableColumnType
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/tables/{tableId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint GET /v1/teams/{teamId}/tables
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/teams/{teamId}/tables
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @endpoint PATCH /v1/tables/{tableId}
 * @usedBySchema VaultTableColumnInputSchema
 * @usedBySchema VaultTableColumnSchema
 * @contractShape vault.table-column-type
 * @contractRole canonical
 */
export const VaultTableColumnTypeSchema = Object.assign(z.union([VaultTableColumnTypeSchemaKnownMembers, z.string()]), { enum: VaultTableColumnTypeSchemaKnownMembers.enum });
//# sourceMappingURL=table-column-type.js.map