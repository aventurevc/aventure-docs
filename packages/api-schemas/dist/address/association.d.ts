import { z } from "zod/v4";
declare const AddressAssociationSchemaDefinition: z.ZodObject<{
    endDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    id: z.ZodInt;
    isCurrent: z.ZodBoolean;
    role: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    startDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
}, z.core.$strip>;
type AddressAssociationDefinition = z.infer<typeof AddressAssociationSchemaDefinition>;
export interface AddressAssociationSchemaInput extends z.input<typeof AddressAssociationSchemaDefinition> {
}
/**
 * One role and effective period for a physical address association
 *
 * @openapiSchema AddressAssociation
 * @contractShape address.association
 * @contractRole canonical
 */
export declare const AddressAssociationSchema: z.ZodType<AddressAssociationDefinition, AddressAssociationSchemaInput>;
export type AddressAssociation = z.infer<typeof AddressAssociationSchema>;
export {};
