import { z } from "zod/v4";
/**
 * Meaning of an entity or person address association. Dominant is the operating headquarters; domicile is the legal or registered seat and is not evidence of operational presence; origin is the founding or historical location; operatingLocation is a company-operated branch, office, or storefront; franchiseLocation is a franchised outlet.
 *
 * @openapiSchema AddressAssociationRole
 * @contractShape address.association-role
 * @contractRole canonical
 */
export declare const AddressAssociationRoleSchema: z.ZodUnion<readonly [z.ZodEnum<{
    domicile: "domicile";
    dominant: "dominant";
    franchiseLocation: "franchiseLocation";
    operatingLocation: "operatingLocation";
    origin: "origin";
}>, z.ZodString]> & {
    enum: {
        domicile: "domicile";
        dominant: "dominant";
        franchiseLocation: "franchiseLocation";
        operatingLocation: "operatingLocation";
        origin: "origin";
    };
};
export type AddressAssociationRole = z.infer<typeof AddressAssociationRoleSchema>;
