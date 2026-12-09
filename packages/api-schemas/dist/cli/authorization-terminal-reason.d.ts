import { z } from "zod/v4";
/**
 * CLI authorization terminal explanation
 *
 * @openapiSchema CliAuthorizationTerminalReason
 * @contractShape cli.authorization-terminal-reason
 * @contractRole canonical
 */
export declare const CliAuthorizationTerminalReasonSchema: z.ZodUnion<readonly [z.ZodEnum<{
    "API-key quota reached": "API-key quota reached";
    "Authorization request expired": "Authorization request expired";
    "CLI authorization expired before acknowledgement": "CLI authorization expired before acknowledgement";
    "Clerk create response validation failed": "Clerk create response validation failed";
    "Credential delivery encryption failed": "Credential delivery encryption failed";
    "Credential issuance could not be recovered": "Credential issuance could not be recovered";
    "Credential issuance failed": "Credential issuance failed";
    "Credential issuance finalization was lost": "Credential issuance finalization was lost";
    "Credential issuance lost its database claim": "Credential issuance lost its database claim";
    "Credential issuance recovery revoked an unrecoverable key": "Credential issuance recovery revoked an unrecoverable key";
    "Denied by user": "Denied by user";
    "Revoked by user": "Revoked by user";
}>, z.ZodString]> & {
    enum: {
        "API-key quota reached": "API-key quota reached";
        "Authorization request expired": "Authorization request expired";
        "CLI authorization expired before acknowledgement": "CLI authorization expired before acknowledgement";
        "Clerk create response validation failed": "Clerk create response validation failed";
        "Credential delivery encryption failed": "Credential delivery encryption failed";
        "Credential issuance could not be recovered": "Credential issuance could not be recovered";
        "Credential issuance failed": "Credential issuance failed";
        "Credential issuance finalization was lost": "Credential issuance finalization was lost";
        "Credential issuance lost its database claim": "Credential issuance lost its database claim";
        "Credential issuance recovery revoked an unrecoverable key": "Credential issuance recovery revoked an unrecoverable key";
        "Denied by user": "Denied by user";
        "Revoked by user": "Revoked by user";
    };
};
export type CliAuthorizationTerminalReason = z.infer<typeof CliAuthorizationTerminalReasonSchema>;
