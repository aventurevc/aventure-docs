import { z } from "zod/v4";
declare const ProvisionedAllocationRefusalSchemaDefinition: z.ZodObject<{
    change: z.ZodEnum<{
        RESIZE: "RESIZE";
        RETIREMENT: "RETIREMENT";
    }>;
    queue: z.ZodArray<z.ZodString>;
    role: z.ZodString;
}, z.core.$strip>;
type ProvisionedAllocationRefusalDefinition = z.infer<typeof ProvisionedAllocationRefusalSchemaDefinition>;
export interface ProvisionedAllocationRefusalSchemaInput extends z.input<typeof ProvisionedAllocationRefusalSchemaDefinition> {
}
/**
 * A worker role whose provisioned queue allocation the refused job queue policy change would alter, with every queue its workers poll.
 *
 * @openapiSchema ProvisionedAllocationRefusal
 * @standardProblemResponse
 * @contractShape provisioned.allocation-refusal
 * @contractRole canonical
 */
export declare const ProvisionedAllocationRefusalSchema: z.ZodType<ProvisionedAllocationRefusalDefinition, ProvisionedAllocationRefusalSchemaInput>;
export type ProvisionedAllocationRefusal = z.infer<typeof ProvisionedAllocationRefusalSchema>;
export {};
