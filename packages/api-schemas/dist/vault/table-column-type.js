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
 * @contractShape vault.table-column-type
 * @contractRole canonical
 */
export const VaultTableColumnTypeSchema = Object.assign(z.union([VaultTableColumnTypeSchemaKnownMembers, z.string()]), { enum: VaultTableColumnTypeSchemaKnownMembers.enum });
