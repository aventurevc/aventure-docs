// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressAssociationSchema } from "./association.js";
import { AddressCitySchema } from "./city.js";
import { AddressCountrySchema } from "./country.js";
import { AddressStateSchema } from "./state.js";
/**
 * A postal address of an entity or person.
 *
 * @openapiSchema Address
 * @contractShape address.address
 * @contractRole canonical
 */
export const AddressSchema = z.object({
    /** Legacy address row identifier */
    address: z.int().nullish(),
    /** Canonical street address line. */
    addressLine1: z.string().nullish(),
    /** Canonical suite, floor, or secondary address line. */
    addressLine2: z.string().nullish(),
    /** Role-period associations for this physical address */
    association: z.array(AddressAssociationSchema).optional(),
    /** City reference */
    city: AddressCitySchema.nullish(),
    /** Country reference */
    country: AddressCountrySchema.nullish(),
    countryAbbrev: z.string().nullish(),
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    /** Single-line formatted address */
    fullAddress: z.string().nullish(),
    /** Id of this listed row's first association; PATCH and DELETE address one association by its association[].id, so a row holding several roles needs one call each */
    id: z.int().nullish(),
    /** Deprecated aggregate compatibility flag; true when any association is current */
    isCurrent: z.boolean().nullish(),
    /** Deprecated legacy flag marking the current legal/registered seat (domicile), not the operating HQ; it retires on 2027-02-05. Read a current association[].role of domicile for the legal seat, and match enrichment.headquartersAddressId to enrichment.address[].id for the operating headquarters. */
    isHq: z.boolean().nullish(),
    /** Deprecated legacy flag marking the current operating headquarters (dominant); it retires on 2027-02-05. Match enrichment.headquartersAddressId to enrichment.address[].id, or read a current association[].role of dominant. */
    isPrimary: z.boolean().nullish(),
    latitude: z.number().nullish(),
    longitude: z.number().nullish(),
    /** Canonical postal or ZIP code. */
    postalCode: z.string().nullish(),
    /** State or region reference */
    state: AddressStateSchema.nullish(),
    /** Canonical state or region abbreviation. */
    stateAbbrev: z.string().nullish(),
    street: z.string().nullish(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
});
