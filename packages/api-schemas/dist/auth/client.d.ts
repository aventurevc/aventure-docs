import { z } from "zod/v4";
/**
 * @openapiSchema AuthClient
 * @contractShape auth.client
 * @contractRole canonical
 */
export declare const AuthClientSchema: z.ZodObject<{
    authorizationServer: z.ZodString;
    clientId: z.ZodString;
    mcpResource: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    redirectUri: z.ZodString;
    resource: z.ZodString;
    scope: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export interface AuthClientSchemaInput extends z.input<typeof AuthClientSchema> {
}
export type AuthClient = z.infer<typeof AuthClientSchema>;
