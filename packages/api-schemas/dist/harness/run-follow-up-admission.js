// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Whether the follow-up runs requested when this run last finished have all been filed
 *
 * @openapiSchema HarnessRunFollowUpAdmission
 * @contractShape harness.run-follow-up-admission
 * @contractRole canonical
 */
export const HarnessRunFollowUpAdmissionSchema = z.enum([
    "UNTRACKED",
    "PENDING",
    "SETTLED",
    "REJECTED",
]);
