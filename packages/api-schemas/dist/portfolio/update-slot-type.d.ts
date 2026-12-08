import { z } from "zod/v4";
/**
 * Whether a checklist slot expects an uploaded file or a URL link.
 *
 * @openapiSchema PortfolioUpdateSlotType
 * @contractShape portfolio.update-slot-type
 * @contractRole canonical
 */
export declare const PortfolioUpdateSlotTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FILE: "FILE";
    URL: "URL";
}>, z.ZodString]> & {
    enum: {
        FILE: "FILE";
        URL: "URL";
    };
};
export type PortfolioUpdateSlotType = z.infer<typeof PortfolioUpdateSlotTypeSchema>;
