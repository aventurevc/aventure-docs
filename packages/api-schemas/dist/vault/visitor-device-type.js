// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultVisitorDeviceTypeSchemaKnownMembers = z.enum([
    "DESKTOP",
    "MOBILE",
    "TABLET",
    "BOT",
    "UNKNOWN",
]);
/**
 * Visitor device category resolved from request headers.
 *
 * @openapiSchema VaultVisitorDeviceType
 * @contractShape vault.visitor-device-type
 * @contractRole canonical
 */
export const VaultVisitorDeviceTypeSchema = Object.assign(z.union([VaultVisitorDeviceTypeSchemaKnownMembers, z.string()]), { enum: VaultVisitorDeviceTypeSchemaKnownMembers.enum });
