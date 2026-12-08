// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Associations to match.
 *
 * @openapiSchema PersonAssociationTenure
 * @contractShape person.association-tenure
 * @contractRole canonical
 */
export const PersonAssociationTenureSchema = z.enum(["CURRENT", "PAST", "ANY"]);
