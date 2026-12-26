import { z } from "zod/v4";
declare const RegistryFilingAddressSchemaDefinition: z.ZodObject<{
    addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    cityName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sourceUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type RegistryFilingAddressDefinition = z.infer<typeof RegistryFilingAddressSchemaDefinition>;
export interface RegistryFilingAddressSchemaInput extends z.input<typeof RegistryFilingAddressSchemaDefinition> {
}
/**
 * One address a registry filing states.
 *
 * @openapiSchema RegistryFilingAddress
 * @contractShape registry.filing-address
 * @contractRole canonical
 */
export declare const RegistryFilingAddressSchema: z.ZodType<RegistryFilingAddressDefinition, RegistryFilingAddressSchemaInput>;
export type RegistryFilingAddress = z.infer<typeof RegistryFilingAddressSchema>;
export {};
