import { z } from "zod/v4";
/**
 * Country reference used inside an address
 *
 * @openapiSchema AddressCountry
 * @contractShape address.country
 * @contractRole canonical
 */
export declare const AddressCountrySchema: z.ZodObject<{
    countryCodeChar2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    countryCodeChar3: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodString;
    unRegion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    unSubregion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface AddressCountrySchemaInput extends z.input<typeof AddressCountrySchema> {
}
export type AddressCountry = z.infer<typeof AddressCountrySchema>;
