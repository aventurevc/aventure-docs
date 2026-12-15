import { z } from "zod/v4";
declare const LandingPageVariantSchemaDefinition: z.ZodObject<{
    conversion: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        destination: z.ZodString;
        heading: z.ZodString;
        subtext: z.ZodString;
    }, z.core.$strip>>>;
    faq: z.ZodArray<z.ZodType<{
        answer: string;
        billingOnly: boolean;
        href?: string | null | undefined;
        linkLabel?: string | null | undefined;
        question: string;
    }, import("./page-faq.ts").LandingPageFaqSchemaInput, z.core.$ZodTypeInternals<{
        answer: string;
        billingOnly: boolean;
        href?: string | null | undefined;
        linkLabel?: string | null | undefined;
        question: string;
    }, import("./page-faq.ts").LandingPageFaqSchemaInput>>>;
    hero: z.ZodType<{
        emailDestination?: string | null | undefined;
        emailInputPlaceholder?: string | null | undefined;
        headline: string;
        primaryCtaHref: string;
        primaryCtaLabel: string;
        primaryCtaMode: string;
        secondaryCtaHref?: string | null | undefined;
        secondaryCtaLabel?: string | null | undefined;
        subtext: string;
    }, import("./page-hero.ts").LandingPageHeroSchemaInput, z.core.$ZodTypeInternals<{
        emailDestination?: string | null | undefined;
        emailInputPlaceholder?: string | null | undefined;
        headline: string;
        primaryCtaHref: string;
        primaryCtaLabel: string;
        primaryCtaMode: string;
        secondaryCtaHref?: string | null | undefined;
        secondaryCtaLabel?: string | null | undefined;
        subtext: string;
    }, import("./page-hero.ts").LandingPageHeroSchemaInput>>;
    heroLayout: z.ZodUnion<readonly [z.ZodEnum<{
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
    key: z.ZodString;
    label: z.ZodString;
    metaDescription: z.ZodString;
    metaTitle: z.ZodString;
    offerVariantKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    painPointQuery: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    section: z.ZodArray<z.ZodType<{
        ctaHref?: string | null | undefined;
        ctaLabel?: string | null | undefined;
        heading: string;
        slotKey: string;
        subtext?: string | null | undefined;
    }, import("./page-section.ts").LandingPageSectionSchemaInput, z.core.$ZodTypeInternals<{
        ctaHref?: string | null | undefined;
        ctaLabel?: string | null | undefined;
        heading: string;
        slotKey: string;
        subtext?: string | null | undefined;
    }, import("./page-section.ts").LandingPageSectionSchemaInput>>>;
    trafficWeight: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    utmMatch: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        utmCampaign: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmContent: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        utmTerm: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type LandingPageVariantDefinition = z.infer<typeof LandingPageVariantSchemaDefinition>;
export interface LandingPageVariantSchemaInput extends z.input<typeof LandingPageVariantSchemaDefinition> {
}
/**
 * Complete editable copy, layout, and CTA configuration for one page variant.
 *
 * @openapiSchema LandingPageVariant
 * @contractShape landing.page-variant
 * @contractRole canonical
 */
export declare const LandingPageVariantSchema: z.ZodType<LandingPageVariantDefinition, LandingPageVariantSchemaInput>;
export type LandingPageVariant = z.infer<typeof LandingPageVariantSchema>;
export {};
