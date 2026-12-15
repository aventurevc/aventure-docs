import { z } from "zod/v4";
declare const LandingPageEntrySchemaDefinition: z.ZodObject<{
    defaultVariantKey: z.ZodString;
    route: z.ZodString;
    variant: z.ZodArray<z.ZodType<{
        conversion?: {
            destination: string;
            heading: string;
            subtext: string;
        } | null | undefined;
        faq: {
            answer: string;
            billingOnly: boolean;
            href?: string | null | undefined;
            linkLabel?: string | null | undefined;
            question: string;
        }[];
        hero: {
            emailDestination?: string | null | undefined;
            emailInputPlaceholder?: string | null | undefined;
            headline: string;
            primaryCtaHref: string;
            primaryCtaLabel: string;
            primaryCtaMode: string;
            secondaryCtaHref?: string | null | undefined;
            secondaryCtaLabel?: string | null | undefined;
            subtext: string;
        };
        heroLayout: string;
        key: string;
        label: string;
        metaDescription: string;
        metaTitle: string;
        offerVariantKey?: string | null | undefined;
        painPointQuery?: string | null | undefined;
        section: {
            ctaHref?: string | null | undefined;
            ctaLabel?: string | null | undefined;
            heading: string;
            slotKey: string;
            subtext?: string | null | undefined;
        }[];
        trafficWeight?: number | null | undefined;
        utmMatch?: {
            utmCampaign?: string | null | undefined;
            utmContent?: string | null | undefined;
            utmTerm?: string | null | undefined;
        } | null | undefined;
    }, import("./page-variant.ts").LandingPageVariantSchemaInput, z.core.$ZodTypeInternals<{
        conversion?: {
            destination: string;
            heading: string;
            subtext: string;
        } | null | undefined;
        faq: {
            answer: string;
            billingOnly: boolean;
            href?: string | null | undefined;
            linkLabel?: string | null | undefined;
            question: string;
        }[];
        hero: {
            emailDestination?: string | null | undefined;
            emailInputPlaceholder?: string | null | undefined;
            headline: string;
            primaryCtaHref: string;
            primaryCtaLabel: string;
            primaryCtaMode: string;
            secondaryCtaHref?: string | null | undefined;
            secondaryCtaLabel?: string | null | undefined;
            subtext: string;
        };
        heroLayout: string;
        key: string;
        label: string;
        metaDescription: string;
        metaTitle: string;
        offerVariantKey?: string | null | undefined;
        painPointQuery?: string | null | undefined;
        section: {
            ctaHref?: string | null | undefined;
            ctaLabel?: string | null | undefined;
            heading: string;
            slotKey: string;
            subtext?: string | null | undefined;
        }[];
        trafficWeight?: number | null | undefined;
        utmMatch?: {
            utmCampaign?: string | null | undefined;
            utmContent?: string | null | undefined;
            utmTerm?: string | null | undefined;
        } | null | undefined;
    }, import("./page-variant.ts").LandingPageVariantSchemaInput>>>;
}, z.core.$strip>;
type LandingPageEntryDefinition = z.infer<typeof LandingPageEntrySchemaDefinition>;
export interface LandingPageEntrySchemaInput extends z.input<typeof LandingPageEntrySchemaDefinition> {
}
/**
 * Route binding with its active default variant and all experiment variants.
 *
 * @openapiSchema LandingPageEntry
 * @contractShape landing.page-entry
 * @contractRole canonical
 */
export declare const LandingPageEntrySchema: z.ZodType<LandingPageEntryDefinition, LandingPageEntrySchemaInput>;
export type LandingPageEntry = z.infer<typeof LandingPageEntrySchema>;
export {};
