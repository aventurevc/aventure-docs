import { z } from "zod/v4";
/**
 * Operating state accepted by entity filters and mutation endpoints. Acquired Subsidiary means the entity was acquired and still operates; Closed (Acquihire) means the entity was acquired for its team and is terminal, rendering like Closed everywhere; Acquired means the entity is terminal, folded into the buyer, or closed.
 *
 * @openapiSchema EntityOperatingStatus
 * @contractShape entity.operating-status
 * @contractRole canonical
 */
export declare const EntityOperatingStatusSchema: z.ZodEnum<{
    Acquired: "Acquired";
    "Acquired Subsidiary": "Acquired Subsidiary";
    Closed: "Closed";
    "Closed (Acquihire)": "Closed (Acquihire)";
    Inactive: "Inactive";
    Operating: "Operating";
}>;
export type EntityOperatingStatus = z.infer<typeof EntityOperatingStatusSchema>;
