// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultVisitorTrafficTypeSchemaKnownMembers = z.enum([
    "BROWSER",
    "VERIFIED_BOT",
    "DECLARED_BOT",
    "AUTOMATION",
]);
/**
 * Classification of whether a share visitor request came from a browser or bot.
 *
 * @openapiSchema VaultVisitorTrafficType
 * @contractShape vault.visitor-traffic-type
 * @contractRole canonical
 */
export const VaultVisitorTrafficTypeSchema = Object.assign(z.union([VaultVisitorTrafficTypeSchemaKnownMembers, z.string()]), { enum: VaultVisitorTrafficTypeSchemaKnownMembers.enum });
