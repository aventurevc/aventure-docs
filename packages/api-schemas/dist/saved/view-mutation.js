// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SavedViewParamSchema } from "./view-param.js";
const SavedViewMutationSchemaDefinition = z.object({
    description: z.string().max(255).nullish(),
    /** Whether to notify the owner when the saved view gains matching records; defaults to true when omitted or null */
    notifyOnChange: z.boolean().nullish(),
    param: SavedViewParamSchema.nullish(),
    title: z.string().min(1).max(100).nullish(),
});
/**
 * Canonical saved-view mutation payload for create and update flows
 *
 * @openapiSchema SavedViewMutation
 * @contractShape saved.view-mutation
 * @contractRole canonical
 */
export const SavedViewMutationSchema = SavedViewMutationSchemaDefinition;
