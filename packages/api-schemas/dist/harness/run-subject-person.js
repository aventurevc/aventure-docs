// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * The person a research run's target page names: id, slug, display name, and the current headline role. Absent when the target is not a person page the caller may read.
 *
 * @openapiSchema HarnessRunSubjectPerson
 * @contractShape harness.run-subject-person
 * @contractRole canonical
 */
export const HarnessRunSubjectPersonSchema = z.object({
    /** Employer of the headline role; null without one */
    employerName: z.string().nullish(),
    /** Person id */
    id: z.uuid(),
    /** Name to display, as the person's page heading shows it: the full name with any nickname in parentheses after the given name */
    nameDisplay: z.string(),
    /** Title of the person's current headline role; null without one */
    roleTitle: z.string().nullish(),
    /** Current public profile slug */
    slug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255),
});
