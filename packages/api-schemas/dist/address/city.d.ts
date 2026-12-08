import { z } from "zod/v4";
/**
 * City reference used inside an address
 *
 * @openapiSchema AddressCity
 * @contractShape address.city
 * @contractRole canonical
 */
export declare const AddressCitySchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodString;
}, z.core.$strip>;
export interface AddressCitySchemaInput extends z.input<typeof AddressCitySchema> {
}
export type AddressCity = z.infer<typeof AddressCitySchema>;
