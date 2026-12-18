import { z } from "zod/v4";
export declare const ENTITY_LOOKUP_EXACT_ENDPOINT: "/v1/entities/lookup-exact";
/**
 * Request-side query params for `GET /v1/entities/lookup-exact`.
 *
 * Generated from inline OpenAPI query parameters published by the backend controller.
 *
 * @endpoint GET /v1/entities/lookup-exact
 * @contractShape entity.lookup-exact-param
 * @contractRole canonical
 */
export declare const EntityLookupExactParamSchema: z.ZodObject<{
    companySlug: z.ZodOptional<z.ZodString>;
    comparisonEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    financialPeriod: z.ZodOptional<z.ZodString>;
    financialYear: z.ZodOptional<z.ZodInt>;
    includePrivate: z.ZodOptional<z.ZodBoolean>;
    location: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    nameBrand: z.ZodOptional<z.ZodString>;
    nameLegal: z.ZodOptional<z.ZodString>;
    permitMonogram: z.ZodOptional<z.ZodBoolean>;
    providerTypeRecord: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    typeRecord: z.ZodOptional<z.ZodString>;
    url: z.ZodOptional<z.ZodString>;
    urlDomain: z.ZodOptional<z.ZodString>;
    urlMatchMode: z.ZodOptional<z.ZodString>;
    urlType: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type EntityLookupExactParam = z.infer<typeof EntityLookupExactParamSchema>;
