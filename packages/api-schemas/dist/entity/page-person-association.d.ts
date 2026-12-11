import { z } from "zod/v4";
declare const PageEntityPersonAssociationSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodObject<{
        associationId: z.ZodInt;
        endDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        entityAddress: z.ZodArray<z.ZodObject<{
            address: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            association: z.ZodOptional<z.ZodArray<z.ZodType<{
                endDate?: string | null | undefined;
                id: number;
                isCurrent: boolean;
                role?: string | null | undefined;
                startDate?: string | null | undefined;
            }, import("../address/association.ts").AddressAssociationSchemaInput, z.core.$ZodTypeInternals<{
                endDate?: string | null | undefined;
                id: number;
                isCurrent: boolean;
                role?: string | null | undefined;
                startDate?: string | null | undefined;
            }, import("../address/association.ts").AddressAssociationSchemaInput>>>>;
            city: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                name: z.ZodString;
            }, z.core.$strip>>>;
            country: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                countryCodeChar2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                countryCodeChar3: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                name: z.ZodString;
                unRegion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                unSubregion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            countryAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            fullAddress: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isHq: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            state: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                name: z.ZodString;
                stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            street: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        }, z.core.$strip>>;
        entityId: z.ZodUUID;
        entityIsPublic: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        entityLogo: z.ZodObject<{
            hasOwnLogo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isMonogram: z.ZodBoolean;
            logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquareHash: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquareVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
            logoVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        }, z.core.$strip>;
        entityName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        entityOperatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        entitySlug: z.ZodString;
        entityType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            "Business Line": "Business Line";
            Company: "Company";
            Fund: "Fund";
            Government: "Government";
            "Investment Firm": "Investment Firm";
            Nonprofit: "Nonprofit";
            Organization: "Organization";
            Product: "Product";
            Service: "Service";
        }>>>;
        entityUrlLink: z.ZodArray<z.ZodObject<{
            crawlCdnProvider: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                akamai: "akamai";
                awsCloudfront: "awsCloudfront";
                azureCdn: "azureCdn";
                bunny: "bunny";
                cdn77: "cdn77";
                cdnetworks: "cdnetworks";
                cloudflare: "cloudflare";
                digitalocean: "digitalocean";
                fastly: "fastly";
                gcore: "gcore";
                googlecloudCdn: "googlecloudCdn";
                incapsula: "incapsula";
                keycdn: "keycdn";
                leaseweb: "leaseweb";
                netlify: "netlify";
                none: "none";
                stackpath: "stackpath";
                sucuri: "sucuri";
                unknown: "unknown";
                vercel: "vercel";
            }>>>;
            crawlRenderMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                jsEnhanced: "jsEnhanced";
                jsRequired: "jsRequired";
                static: "static";
            }>>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            owner: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            }, z.core.$strip>>>;
            sourceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            statusChecked: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            url: z.ZodString;
            urlType: z.ZodString;
        }, z.core.$strip>>;
        isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        personAddress: z.ZodArray<z.ZodObject<{
            address: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            association: z.ZodOptional<z.ZodArray<z.ZodType<{
                endDate?: string | null | undefined;
                id: number;
                isCurrent: boolean;
                role?: string | null | undefined;
                startDate?: string | null | undefined;
            }, import("../address/association.ts").AddressAssociationSchemaInput, z.core.$ZodTypeInternals<{
                endDate?: string | null | undefined;
                id: number;
                isCurrent: boolean;
                role?: string | null | undefined;
                startDate?: string | null | undefined;
            }, import("../address/association.ts").AddressAssociationSchemaInput>>>>;
            city: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                name: z.ZodString;
            }, z.core.$strip>>>;
            country: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                countryCodeChar2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                countryCodeChar3: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                name: z.ZodString;
                unRegion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                unSubregion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            countryAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            fullAddress: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isHq: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            state: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                name: z.ZodString;
                stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            street: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        }, z.core.$strip>>;
        personId: z.ZodUUID;
        personImage: z.ZodObject<{
            isMonogram: z.ZodBoolean;
            picture: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            pictureVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        }, z.core.$strip>;
        personName: z.ZodString;
        personSlug: z.ZodString;
        personUrlLink: z.ZodArray<z.ZodObject<{
            crawlCdnProvider: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                akamai: "akamai";
                awsCloudfront: "awsCloudfront";
                azureCdn: "azureCdn";
                bunny: "bunny";
                cdn77: "cdn77";
                cdnetworks: "cdnetworks";
                cloudflare: "cloudflare";
                digitalocean: "digitalocean";
                fastly: "fastly";
                gcore: "gcore";
                googlecloudCdn: "googlecloudCdn";
                incapsula: "incapsula";
                keycdn: "keycdn";
                leaseweb: "leaseweb";
                netlify: "netlify";
                none: "none";
                stackpath: "stackpath";
                sucuri: "sucuri";
                unknown: "unknown";
                vercel: "vercel";
            }>>>;
            crawlRenderMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                jsEnhanced: "jsEnhanced";
                jsRequired: "jsRequired";
                static: "static";
            }>>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            owner: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            }, z.core.$strip>>>;
            sourceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            statusChecked: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            url: z.ZodString;
            urlType: z.ZodString;
        }, z.core.$strip>>;
        score: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        startDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        titleFunction: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        titleId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        titleLevel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        titleName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    empty: z.ZodOptional<z.ZodBoolean>;
    first: z.ZodOptional<z.ZodBoolean>;
    last: z.ZodOptional<z.ZodBoolean>;
    number: z.ZodOptional<z.ZodInt>;
    numberOfElements: z.ZodOptional<z.ZodInt>;
    pageable: z.ZodOptional<z.ZodObject<{
        offset: z.ZodOptional<z.ZodNumber>;
        paged: z.ZodOptional<z.ZodBoolean>;
        pageNumber: z.ZodOptional<z.ZodInt>;
        pageSize: z.ZodOptional<z.ZodInt>;
        sort: z.ZodOptional<z.ZodObject<{
            empty: z.ZodOptional<z.ZodBoolean>;
            sorted: z.ZodOptional<z.ZodBoolean>;
            unsorted: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        unpaged: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    size: z.ZodOptional<z.ZodInt>;
    sort: z.ZodOptional<z.ZodObject<{
        empty: z.ZodOptional<z.ZodBoolean>;
        sorted: z.ZodOptional<z.ZodBoolean>;
        unsorted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    totalElements: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
type PageEntityPersonAssociationDefinition = z.infer<typeof PageEntityPersonAssociationSchemaDefinition>;
export interface PageEntityPersonAssociationSchemaInput extends z.input<typeof PageEntityPersonAssociationSchemaDefinition> {
}
/**
 * @openapiSchema PageEntityPersonAssociation
 * @contractShape entity.page-person-association
 * @contractRole canonical
 * @ownerModule entity/page-person-association.ts
 */
export declare const PageEntityPersonAssociationSchema: z.ZodType<PageEntityPersonAssociationDefinition, PageEntityPersonAssociationSchemaInput>;
export type PageEntityPersonAssociation = z.infer<typeof PageEntityPersonAssociationSchema>;
export {};
