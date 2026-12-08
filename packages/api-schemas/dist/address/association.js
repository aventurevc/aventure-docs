// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AddressAssociationRoleSchema } from "./association-role.js";
const AddressAssociationSchemaDefinition = z.object({
    /** Last known day this role applied */
    endDate: z.iso.date().nullish(),
    /** Address association row identifier */
    id: z.int(),
    /** Whether this role is currently relevant */
    isCurrent: z.boolean(),
    /** Address association role; null means unclassified */
    role: AddressAssociationRoleSchema.nullish(),
    /** First known day this role applied */
    startDate: z.iso.date().nullish(),
});
/**
 * One role and effective period for a physical address association
 *
 * @openapiSchema AddressAssociation
 * @contractShape address.association
 * @contractRole canonical
 */
export const AddressAssociationSchema = AddressAssociationSchemaDefinition;
