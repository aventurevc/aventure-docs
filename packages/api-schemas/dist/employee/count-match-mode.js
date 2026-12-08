// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EmployeeCountMatchModeSchemaKnownMembers = z.enum(["numeric", "overlap", "containment"]);
/**
 * How the requested bounds match the selected current workforce observation.
 *
 * @openapiSchema EmployeeCountMatchMode
 * @contractShape employee.count-match-mode
 * @contractRole canonical
 */
export const EmployeeCountMatchModeSchema = Object.assign(z.union([EmployeeCountMatchModeSchemaKnownMembers, z.string()]), { enum: EmployeeCountMatchModeSchemaKnownMembers.enum });
