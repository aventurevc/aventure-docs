import { z } from "zod/v4";
/**
 * ACQUIRED for a completed acquisition; IPO for a completed initial public offering.
 *
 * @openapiSchema EntityPrecedentExitType
 * @contractShape entity.precedent-exit-type
 * @contractRole canonical
 */
export declare const EntityPrecedentExitTypeSchema: z.ZodEnum<{
    ACQUIRED: "ACQUIRED";
    IPO: "IPO";
}>;
export type EntityPrecedentExitType = z.infer<typeof EntityPrecedentExitTypeSchema>;
