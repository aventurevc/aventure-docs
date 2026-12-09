import { z } from "zod/v4";
/**
 * Primary relationship type that a team engages with in its workspace.
 *
 * @openapiSchema TeamRelationshipType
 * @contractShape team.relationship-type
 * @contractRole canonical
 */
export declare const TeamRelationshipTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    CLIENT: "CLIENT";
    INVESTOR: "INVESTOR";
    PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
    VENDOR: "VENDOR";
}>, z.ZodString]> & {
    enum: {
        CLIENT: "CLIENT";
        INVESTOR: "INVESTOR";
        PORTFOLIO_COMPANY: "PORTFOLIO_COMPANY";
        VENDOR: "VENDOR";
    };
};
export type TeamRelationshipType = z.infer<typeof TeamRelationshipTypeSchema>;
