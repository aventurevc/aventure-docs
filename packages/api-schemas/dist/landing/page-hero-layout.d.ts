import { z } from "zod/v4";
/**
 * Visual layout mode for a service landing page hero section.
 *
 * @openapiSchema LandingPageHeroLayout
 * @contractShape landing.page-hero-layout
 * @contractRole canonical
 */
export declare const LandingPageHeroLayoutSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COMPACT_CONVERSION: "COMPACT_CONVERSION";
    DARK_COVER: "DARK_COVER";
    SPLIT_FORM: "SPLIT_FORM";
    SPLIT_MEDIA: "SPLIT_MEDIA";
}>, z.ZodString]> & {
    enum: {
        COMPACT_CONVERSION: "COMPACT_CONVERSION";
        DARK_COVER: "DARK_COVER";
        SPLIT_FORM: "SPLIT_FORM";
        SPLIT_MEDIA: "SPLIT_MEDIA";
    };
};
export type LandingPageHeroLayout = z.infer<typeof LandingPageHeroLayoutSchema>;
