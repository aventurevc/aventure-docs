// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Extra check on listed entities. COMPANY_LISTING_READY returns only operating companies and business lines that have a real (not generated) logo, a founding year, a current headquarters, and recorded positive funding with a stage; NONE applies no extra check.
 *
 * @openapiSchema EntityListQualityGate
 * @contractShape entity.list-quality-gate
 * @contractRole canonical
 */
export const EntityListQualityGateSchema = z.enum(["NONE", "COMPANY_LISTING_READY"]);
