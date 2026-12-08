import { z } from "zod/v4";
/**
 * Which kind of entity classification an id belongs to, editorial or standardized; needed on paths where the two kinds can share the same id number.
 *
 * @openapiSchema ClassificationJoinRegistry
 * @contractShape classification.join-registry
 * @contractRole canonical
 */
export declare const ClassificationJoinRegistrySchema: z.ZodUnion<readonly [z.ZodEnum<{
    editorial: "editorial";
    standardized: "standardized";
}>, z.ZodString]> & {
    enum: {
        editorial: "editorial";
        standardized: "standardized";
    };
};
export type ClassificationJoinRegistry = z.infer<typeof ClassificationJoinRegistrySchema>;
