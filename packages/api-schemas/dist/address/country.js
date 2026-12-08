// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Country reference used inside an address
 *
 * @openapiSchema AddressCountry
 * @contractShape address.country
 * @contractRole canonical
 */
export const AddressCountrySchema = z.object({
    /** Two-letter country code */
    countryCodeChar2: z.string().nullish(),
    /** Three-letter country code */
    countryCodeChar3: z.string().nullish(),
    id: z.int().nullish(),
    /** Country name */
    name: z.string(),
    unRegion: z.string().nullish(),
    unSubregion: z.string().nullish(),
});
