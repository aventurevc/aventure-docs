import { z } from "zod/v4";
declare const AuthPermissionGrantSchemaDefinition: z.ZodObject<{
    permission: z.ZodArray<z.ZodString>;
    role: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type AuthPermissionGrantDefinition = z.infer<typeof AuthPermissionGrantSchemaDefinition>;
export interface AuthPermissionGrantSchemaInput extends z.input<typeof AuthPermissionGrantSchemaDefinition> {
}
/**
 * Auth permission grant
 *
 * @openapiSchema AuthPermissionGrant
 * @contractShape auth.permission-grant
 * @contractRole canonical
 */
export declare const AuthPermissionGrantSchema: z.ZodType<AuthPermissionGrantDefinition, AuthPermissionGrantSchemaInput>;
export type AuthPermissionGrant = z.infer<typeof AuthPermissionGrantSchema>;
export {};
