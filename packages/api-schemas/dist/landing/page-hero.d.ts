import { z } from "zod/v4";
declare const LandingPageHeroSchemaDefinition: z.ZodObject<{
    emailDestination: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    emailInputPlaceholder: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    headline: z.ZodString;
    primaryCtaHref: z.ZodString;
    primaryCtaLabel: z.ZodString;
    primaryCtaMode: z.ZodUnion<readonly [z.ZodEnum<{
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
    secondaryCtaHref: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    secondaryCtaLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    subtext: z.ZodString;
}, z.core.$strip>;
type LandingPageHeroDefinition = z.infer<typeof LandingPageHeroSchemaDefinition>;
export interface LandingPageHeroSchemaInput extends z.input<typeof LandingPageHeroSchemaDefinition> {
}
/**
 * Above-the-fold hero copy, CTA mode, and action destinations.
 *
 * @openapiSchema LandingPageHero
 * @contractShape landing.page-hero
 * @contractRole canonical
 */
export declare const LandingPageHeroSchema: z.ZodType<LandingPageHeroDefinition, LandingPageHeroSchemaInput>;
export type LandingPageHero = z.infer<typeof LandingPageHeroSchema>;
export {};
