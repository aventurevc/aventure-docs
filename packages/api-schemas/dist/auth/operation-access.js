// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AuthOperationAccessSchemaKnownMembers = z.enum(["READ", "PERMISSION", "ADMIN"]);
/**
 * Current session access class: ordinary reads, explicit permissions, or admin.
 *
 * @openapiSchema AuthOperationAccess
 * @contractShape auth.operation-access
 * @contractRole canonical
 */
export const AuthOperationAccessSchema = Object.assign(z.union([AuthOperationAccessSchemaKnownMembers, z.string()]), { enum: AuthOperationAccessSchemaKnownMembers.enum });
