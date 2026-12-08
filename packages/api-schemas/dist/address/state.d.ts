import { z } from "zod/v4";
/**
 * State or region reference used inside an address
 *
 * @openapiSchema AddressState
 * @contractShape address.state
 * @contractRole canonical
 */
export declare const AddressStateSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodString;
    stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface AddressStateSchemaInput extends z.input<typeof AddressStateSchema> {
}
export type AddressState = z.infer<typeof AddressStateSchema>;
