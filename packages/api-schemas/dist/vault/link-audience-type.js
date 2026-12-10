// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkAudienceTypeSchemaKnownMembers = z.enum(["general", "group", "team"]);
/**
 * Who a direct share link admits when email access rules apply.
 *
 * @openapiSchema VaultLinkAudienceType
 * @contractShape vault.link-audience-type
 * @contractRole canonical
 */
export const VaultLinkAudienceTypeSchema = Object.assign(z.union([VaultLinkAudienceTypeSchemaKnownMembers, z.string()]), { enum: VaultLinkAudienceTypeSchemaKnownMembers.enum });
