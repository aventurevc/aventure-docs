import { z } from "zod/v4";
/**
 * Completed acquisitions and IPOs with public citations, newest first within each entity.
 *
 * @openapiSchema EntityPrecedentExitList
 * @contractShape entity.precedent-exit-list
 * @contractRole canonical
 */
export declare const EntityPrecedentExitListSchema: z.ZodObject<{
    exit: z.ZodArray<z.ZodType<{
        amount?: number | null | undefined;
        amountUsd?: number | null | undefined;
        currency?: string | null | undefined;
        entityId: string;
        exitDate: string;
        exitId: string;
        exitType: "ACQUIRED" | "IPO";
        publicSource: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        };
    }, import("./precedent-exit.ts").EntityPrecedentExitSchemaInput, z.core.$ZodTypeInternals<{
        amount?: number | null | undefined;
        amountUsd?: number | null | undefined;
        currency?: string | null | undefined;
        entityId: string;
        exitDate: string;
        exitId: string;
        exitType: "ACQUIRED" | "IPO";
        publicSource: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        };
    }, import("./precedent-exit.ts").EntityPrecedentExitSchemaInput>>>;
    partial: z.ZodBoolean;
}, z.core.$strip>;
export interface EntityPrecedentExitListSchemaInput extends z.input<typeof EntityPrecedentExitListSchema> {
}
export type EntityPrecedentExitList = z.infer<typeof EntityPrecedentExitListSchema>;
