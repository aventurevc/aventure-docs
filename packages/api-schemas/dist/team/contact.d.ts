import { z } from "zod/v4";
declare const TeamContactSchemaDefinition: z.ZodObject<{
    email: z.ZodString;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sourceType: z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        MEMBER: "MEMBER";
        NDA_SIGNER: "NDA_SIGNER";
        SUBMITTER: "SUBMITTER";
        VIEWER: "VIEWER";
    }>, z.ZodString]> & {
        enum: {
            MEMBER: "MEMBER";
            NDA_SIGNER: "NDA_SIGNER";
            SUBMITTER: "SUBMITTER";
            VIEWER: "VIEWER";
        };
    }>;
}, z.core.$strip>;
type TeamContactDefinition = z.infer<typeof TeamContactSchemaDefinition>;
export interface TeamContactSchemaInput extends z.input<typeof TeamContactSchemaDefinition> {
}
/**
 * A person the workspace already knows by email address, from its link visitors, NDA signers, file request submitters, and active members
 *
 * @openapiSchema TeamContact
 * @contractShape team.contact
 * @contractRole canonical
 */
export declare const TeamContactSchema: z.ZodType<TeamContactDefinition, TeamContactSchemaInput>;
export type TeamContact = z.infer<typeof TeamContactSchema>;
export {};
