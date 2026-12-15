import { z } from "zod/v4";
declare const LandingPageCatalogDetailSchemaDefinition: z.ZodObject<{
    catalogRevision: z.ZodInt;
    page: z.ZodArray<z.ZodType<{
        defaultVariantKey: string;
        route: string;
        variant: {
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
        }[];
    }, import("./page-entry.ts").LandingPageEntrySchemaInput, z.core.$ZodTypeInternals<{
        defaultVariantKey: string;
        route: string;
        variant: {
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
        }[];
    }, import("./page-entry.ts").LandingPageEntrySchemaInput>>>;
}, z.core.$strip>;
type LandingPageCatalogDetailDefinition = z.infer<typeof LandingPageCatalogDetailSchemaDefinition>;
export interface LandingPageCatalogDetailSchemaInput extends z.input<typeof LandingPageCatalogDetailSchemaDefinition> {
}
/**
 * Landing page catalog and the stored revision serving or created by an edit.
 *
 * @openapiSchema LandingPageCatalogDetail
 * @contractShape landing.page-catalog-detail
 * @contractRole canonical
 */
export declare const LandingPageCatalogDetailSchema: z.ZodType<LandingPageCatalogDetailDefinition, LandingPageCatalogDetailSchemaInput>;
export type LandingPageCatalogDetail = z.infer<typeof LandingPageCatalogDetailSchema>;
export {};
