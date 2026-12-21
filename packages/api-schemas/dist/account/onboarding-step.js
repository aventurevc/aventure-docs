// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountOnboardingStepSchemaKnownMembers = z.enum(["COMPANY", "FIRST_SEARCH", "COMPLETE"]);
/**
 * The onboarding step an enrolled account reaches next
 *
 * @openapiSchema AccountOnboardingStep
 * @contractShape account.onboarding-step
 * @contractRole canonical
 */
export const AccountOnboardingStepSchema = Object.assign(z.union([AccountOnboardingStepSchemaKnownMembers, z.string()]), { enum: AccountOnboardingStepSchemaKnownMembers.enum });
