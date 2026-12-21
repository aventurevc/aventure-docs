import { z } from "zod/v4";
/**
 * Kind of source that knows a contact: MEMBER is an active team member; NDA_SIGNER signed a workspace NDA; SUBMITTER sent files to a file request; VIEWER confirmed the address with a code on a share link.
 *
 * @openapiSchema TeamContactSourceType
 * @contractShape team.contact-source-type
 * @contractRole canonical
 */
export declare const TeamContactSourceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
};
export type TeamContactSourceType = z.infer<typeof TeamContactSourceTypeSchema>;
