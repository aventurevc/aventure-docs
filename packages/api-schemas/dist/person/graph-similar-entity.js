// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFundraiseTransactionEntitySchema } from "../entity/fundraise-transaction-entity.js";
import { PersonGraphMemberSchema } from "./graph-member.js";
const PersonGraphSimilarEntitySchemaDefinition = z.object({
    /** Entity card: core identity plus total funding */
    entity: EntityFundraiseTransactionEntitySchema,
    /** Top-ranked current people at the similar entity */
    keyPerson: z.array(PersonGraphMemberSchema),
});
/**
 * Similar-entity card with its key people
 *
 * @openapiSchema PersonGraphSimilarEntity
 * @contractShape person.graph-similar-entity
 * @contractRole canonical
 */
export const PersonGraphSimilarEntitySchema = PersonGraphSimilarEntitySchemaDefinition;
