import { z } from "zod/v4";
/**
 * A postal address of an entity or person.
 *
 * @openapiSchema Address
 * @contractShape address.address
 * @contractRole canonical
 */
export declare const AddressSchema: z.ZodObject<{
    address: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    association: z.ZodOptional<z.ZodArray<z.ZodType<{
        endDate?: string | null | undefined;
        id: number;
        isCurrent: boolean;
        role?: string | null | undefined;
        startDate?: string | null | undefined;
    }, import("./association.ts").AddressAssociationSchemaInput, z.core.$ZodTypeInternals<{
        endDate?: string | null | undefined;
        id: number;
        isCurrent: boolean;
        role?: string | null | undefined;
        startDate?: string | null | undefined;
    }, import("./association.ts").AddressAssociationSchemaInput>>>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        name: z.ZodString;
    }, z.core.$strip>>>;
    country: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        countryCodeChar2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        countryCodeChar3: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        name: z.ZodString;
        unRegion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        unSubregion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    countryAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    fullAddress: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isHq: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        name: z.ZodString;
        stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    street: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
export interface AddressSchemaInput extends z.input<typeof AddressSchema> {
}
export type Address = z.infer<typeof AddressSchema>;
