// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultVisitorNetworkTypeSchemaKnownMembers = z.enum(["VPN_PROXY", "DATACENTER", "STANDARD"]);
/**
 * Network classification for a visitor IP address (VPN/proxy, datacenter, or standard).
 *
 * @openapiSchema VaultVisitorNetworkType
 * @contractShape vault.visitor-network-type
 * @contractRole canonical
 */
export const VaultVisitorNetworkTypeSchema = Object.assign(z.union([VaultVisitorNetworkTypeSchemaKnownMembers, z.string()]), { enum: VaultVisitorNetworkTypeSchemaKnownMembers.enum });
