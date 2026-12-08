import { z } from "zod/v4";
/**
 * Canonical URL platform type such as website, linkedin, twitter, or github. Lifecycle facts belong on link flags such as isCurrent and isPrimary.
 *
 * @openapiSchema EntityUrlType
 * @contractShape entity.url-type
 * @contractRole canonical
 */
export declare const EntityUrlTypeSchema: z.ZodString;
export type EntityUrlType = z.infer<typeof EntityUrlTypeSchema>;
