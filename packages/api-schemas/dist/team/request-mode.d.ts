import { z } from "zod/v4";
/**
 * Delivery modality for a team request (`OPEN_LINK` or `RECIPIENT_CAMPAIGN`).
 *
 * @openapiSchema TeamRequestMode
 * @contractShape team.request-mode
 * @contractRole canonical
 */
export declare const TeamRequestModeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    OPEN_LINK: "OPEN_LINK";
    RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
}>, z.ZodString]> & {
    enum: {
        OPEN_LINK: "OPEN_LINK";
        RECIPIENT_CAMPAIGN: "RECIPIENT_CAMPAIGN";
    };
};
export type TeamRequestMode = z.infer<typeof TeamRequestModeSchema>;
