// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamCreateSchemaDefinition = z.object({
    /** Team name, with leading and trailing whitespace removed */
    name: z.string().max(200).nullable(),
    /** Initial IANA time zone identifier, such as America/Chicago; stored only when the team is first created, and an idempotent replay keeps the current value. Absent means America/Los_Angeles; an unknown or overlong zone is rejected with 400 when the team is inserted. */
    timezone: z.string().max(64).nullish(),
});
/**
 * @openapiSchema TeamCreate
 * @contractShape team.create
 * @contractRole canonical
 */
export const TeamCreateSchema = TeamCreateSchemaDefinition;
