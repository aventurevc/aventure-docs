import { z } from "zod/v4";
declare const TeamRequestSlotSpecSchemaDefinition: z.ZodObject<{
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
type TeamRequestSlotSpecDefinition = z.infer<typeof TeamRequestSlotSpecSchemaDefinition>;
export interface TeamRequestSlotSpecSchemaInput extends z.input<typeof TeamRequestSlotSpecSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestSlotSpec
 * @contractShape team.request-slot-spec
 * @contractRole canonical
 */
export declare const TeamRequestSlotSpecSchema: z.ZodType<TeamRequestSlotSpecDefinition, TeamRequestSlotSpecSchemaInput>;
export type TeamRequestSlotSpec = z.infer<typeof TeamRequestSlotSpecSchema>;
/**
 * @deprecated Use TeamRequestSlotSpecSchema instead.
 * @openapiSchema TeamRequestSlotSpec
 * @contractShape team.request-slot-spec
 * @contractRole projection
 */
export { TeamRequestSlotSpecSchema as PortfolioUpdateSlotInputSchema, type TeamRequestSlotSpec as PortfolioUpdateSlotInput, type TeamRequestSlotSpecSchemaInput as PortfolioUpdateSlotInputSchemaInput, };
