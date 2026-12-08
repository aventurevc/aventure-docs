// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * State or region reference used inside an address
 *
 * @openapiSchema AddressState
 * @contractShape address.state
 * @contractRole canonical
 */
export const AddressStateSchema = z.object({
    id: z.int().nullish(),
    /** State or region name */
    name: z.string(),
    /** State or region abbreviation */
    stateAbbrev: z.string().nullish(),
});
