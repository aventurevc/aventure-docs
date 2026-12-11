import { z } from "zod/v4";
declare const EntityPrecedentExitSchemaDefinition: z.ZodObject<{
    amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    amountUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entityId: z.ZodUUID;
    exitDate: z.ZodISODate;
    exitId: z.ZodString;
    exitType: z.ZodEnum<{
        ACQUIRED: "ACQUIRED";
        IPO: "IPO";
    }>;
    publicSource: z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
type EntityPrecedentExitDefinition = z.infer<typeof EntityPrecedentExitSchemaDefinition>;
export interface EntityPrecedentExitSchemaInput extends z.input<typeof EntityPrecedentExitSchemaDefinition> {
}
/**
 * One completed acquisition of the entity or one completed IPO of the entity, deduplicated by its deal transaction (acquisition) or by issuer (IPO: at most one per company in the window, the most complete cited record: completed or closed with a complete funding day, then completed or closed, then no status for a company public today).
 *
 * @openapiSchema EntityPrecedentExit
 * @contractShape entity.precedent-exit
 * @contractRole canonical
 */
export declare const EntityPrecedentExitSchema: z.ZodType<EntityPrecedentExitDefinition, EntityPrecedentExitSchemaInput>;
export type EntityPrecedentExit = z.infer<typeof EntityPrecedentExitSchema>;
export {};
