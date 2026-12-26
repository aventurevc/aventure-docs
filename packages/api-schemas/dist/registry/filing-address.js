// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const RegistryFilingAddressSchemaDefinition = z.object({
    /** Street line, such as 6797 Winchester Circle. */
    addressLine1: z.string().max(200).nullish(),
    /** Suite or unit line, stored with an address that sourceUrl makes the main one. */
    addressLine2: z.string().max(200).nullish(),
    /** City name. */
    cityName: z.string().max(200).nullish(),
    /** Postal or ZIP code. */
    postalCode: z.string().max(200).nullish(),
    /** URL of the registry record that states this address. A new company filed under its samUei stores the address as its main location and cites this record for it, when the page is on a .gov site; any other identifier ignores this field. */
    sourceUrl: z.string().max(2000).nullish(),
    /** State or region abbreviation. */
    stateAbbrev: z.string().max(200).nullish(),
});
/**
 * One address a registry filing states.
 *
 * @openapiSchema RegistryFilingAddress
 * @contractShape registry.filing-address
 * @contractRole canonical
 */
export const RegistryFilingAddressSchema = RegistryFilingAddressSchemaDefinition;
