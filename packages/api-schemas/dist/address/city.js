// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * City reference used inside an address
 *
 * @openapiSchema AddressCity
 * @contractShape address.city
 * @contractRole canonical
 */
export const AddressCitySchema = z.object({
    id: z.int().nullish(),
    /** City name */
    name: z.string(),
});
