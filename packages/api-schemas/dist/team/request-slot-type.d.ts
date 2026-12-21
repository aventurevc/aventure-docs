import { z } from "zod/v4";
/**
 * Whether a checklist slot expects an uploaded file or a URL link.
 *
 * @openapiSchema TeamRequestSlotType
 * @contractShape team.request-slot-type
 * @contractRole canonical
 */
export declare const TeamRequestSlotTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FILE: "FILE";
    URL: "URL";
}>, z.ZodString]> & {
    enum: {
        FILE: "FILE";
        URL: "URL";
    };
};
export type TeamRequestSlotType = z.infer<typeof TeamRequestSlotTypeSchema>;
/**
 * @deprecated Use TeamRequestSlotTypeSchema instead.
 * @openapiSchema TeamRequestSlotType
 * @contractShape team.request-slot-type
 * @contractRole projection
 */
export { TeamRequestSlotTypeSchema as PortfolioUpdateSlotTypeSchema, type TeamRequestSlotType as PortfolioUpdateSlotType, };
