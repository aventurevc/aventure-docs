// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AddressAssociationRoleSchemaKnownMembers = z.enum([
    "domicile",
    "dominant",
    "origin",
    "operatingLocation",
    "franchiseLocation",
]);
/**
 * Meaning of an entity or person address association. Dominant is the operating headquarters; domicile is the legal or registered seat and is not evidence of operational presence; origin is the founding or historical location; operatingLocation is a company-operated branch, office, or storefront; franchiseLocation is a franchised outlet.
 *
 * @openapiSchema AddressAssociationRole
 * @contractShape address.association-role
 * @contractRole canonical
 */
export const AddressAssociationRoleSchema = Object.assign(z.union([AddressAssociationRoleSchemaKnownMembers, z.string()]), { enum: AddressAssociationRoleSchemaKnownMembers.enum });
