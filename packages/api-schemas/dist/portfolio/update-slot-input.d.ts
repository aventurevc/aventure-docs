import { z } from "zod/v4";
declare const PortfolioUpdateSlotInputSchemaDefinition: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    label: z.ZodString;
    required: z.ZodBoolean;
    slotKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slotType: z.ZodUnion<readonly [z.ZodEnum<{
        FILE: "FILE";
        URL: "URL";
    }>, z.ZodString]> & {
        enum: {
            FILE: "FILE";
            URL: "URL";
        };
    };
}, z.core.$strip>;
type PortfolioUpdateSlotInputDefinition = z.infer<typeof PortfolioUpdateSlotInputSchemaDefinition>;
export interface PortfolioUpdateSlotInputSchemaInput extends z.input<typeof PortfolioUpdateSlotInputSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateSlotInput
 * @contractShape portfolio.update-slot-input
 * @contractRole canonical
 */
export declare const PortfolioUpdateSlotInputSchema: z.ZodType<PortfolioUpdateSlotInputDefinition, PortfolioUpdateSlotInputSchemaInput>;
export type PortfolioUpdateSlotInput = z.infer<typeof PortfolioUpdateSlotInputSchema>;
export {};
