import { z } from "zod/v4";
/**
 * Associations to match.
 *
 * @openapiSchema PersonAssociationTenure
 * @contractShape person.association-tenure
 * @contractRole canonical
 */
export declare const PersonAssociationTenureSchema: z.ZodEnum<{
    ANY: "ANY";
    CURRENT: "CURRENT";
    PAST: "PAST";
}>;
export type PersonAssociationTenure = z.infer<typeof PersonAssociationTenureSchema>;
