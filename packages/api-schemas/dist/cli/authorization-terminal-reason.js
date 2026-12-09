// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const CliAuthorizationTerminalReasonSchemaKnownMembers = z.enum([
    "Denied by user",
    "Authorization request expired",
    "CLI authorization expired before acknowledgement",
    "Credential issuance recovery revoked an unrecoverable key",
    "Revoked by user",
    "Clerk create response validation failed",
    "Credential issuance failed",
    "Credential issuance could not be recovered",
    "API-key quota reached",
    "Credential issuance lost its database claim",
    "Credential delivery encryption failed",
    "Credential issuance finalization was lost",
]);
/**
 * CLI authorization terminal explanation
 *
 * @openapiSchema CliAuthorizationTerminalReason
 * @contractShape cli.authorization-terminal-reason
 * @contractRole canonical
 */
export const CliAuthorizationTerminalReasonSchema = Object.assign(z.union([CliAuthorizationTerminalReasonSchemaKnownMembers, z.string()]), { enum: CliAuthorizationTerminalReasonSchemaKnownMembers.enum });
