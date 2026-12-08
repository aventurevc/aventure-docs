// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateSlotTypeSchemaKnownMembers = z.enum(["FILE", "URL"]);
/**
 * Whether a checklist slot expects an uploaded file or a URL link.
 *
 * @openapiSchema PortfolioUpdateSlotType
 * @contractShape portfolio.update-slot-type
 * @contractRole canonical
 */
export const PortfolioUpdateSlotTypeSchema = Object.assign(z.union([PortfolioUpdateSlotTypeSchemaKnownMembers, z.string()]), { enum: PortfolioUpdateSlotTypeSchemaKnownMembers.enum });
