import { z } from "zod/v4";
/**
 * How the hero primary CTA acts when a visitor engages with it.
 *
 * @openapiSchema LandingPageCtaMode
 * @contractShape landing.page-cta-mode
 * @contractRole canonical
 */
export declare const LandingPageCtaModeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    INLINE_EMAIL_START: "INLINE_EMAIL_START";
    LINK: "LINK";
    SCROLL_TO_CONVERSION: "SCROLL_TO_CONVERSION";
}>, z.ZodString]> & {
    enum: {
        INLINE_EMAIL_START: "INLINE_EMAIL_START";
        LINK: "LINK";
        SCROLL_TO_CONVERSION: "SCROLL_TO_CONVERSION";
    };
};
export type LandingPageCtaMode = z.infer<typeof LandingPageCtaModeSchema>;
