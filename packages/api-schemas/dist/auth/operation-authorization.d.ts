import { z } from "zod/v4";
declare const AuthOperationAuthorizationSchemaDefinition: z.ZodObject<{
    operation: z.ZodArray<z.ZodType<{
        authorizationPath: string;
        method: "DELETE" | "GET" | "PATCH" | "POST" | "PUT";
        operationId: string;
        path: string;
    }, import("./operation.ts").AuthOperationSchemaInput, z.core.$ZodTypeInternals<{
        authorizationPath: string;
        method: "DELETE" | "GET" | "PATCH" | "POST" | "PUT";
        operationId: string;
        path: string;
    }, import("./operation.ts").AuthOperationSchemaInput>>>;
    operationAccess: z.ZodUnion<readonly [z.ZodEnum<{
        ADMIN: "ADMIN";
        PERMISSION: "PERMISSION";
        READ: "READ";
    }>, z.ZodString]> & {
        enum: {
            ADMIN: "ADMIN";
            PERMISSION: "PERMISSION";
            READ: "READ";
        };
    };
    permissionGrant: z.ZodType<{
        permission: string[];
        role: string[];
    }, import("./permission-grant.ts").AuthPermissionGrantSchemaInput, z.core.$ZodTypeInternals<{
        permission: string[];
        role: string[];
    }, import("./permission-grant.ts").AuthPermissionGrantSchemaInput>>;
}, z.core.$strip>;
type AuthOperationAuthorizationDefinition = z.infer<typeof AuthOperationAuthorizationSchemaDefinition>;
export interface AuthOperationAuthorizationSchemaInput extends z.input<typeof AuthOperationAuthorizationSchemaDefinition> {
}
/**
 * Your current permissions, access level, and which of the API operations you listed you may call under the current authorization policy.
 *
 * @openapiSchema AuthOperationAuthorization
 * @contractShape auth.operation-authorization
 * @contractRole canonical
 */
export declare const AuthOperationAuthorizationSchema: z.ZodType<AuthOperationAuthorizationDefinition, AuthOperationAuthorizationSchemaInput>;
export type AuthOperationAuthorization = z.infer<typeof AuthOperationAuthorizationSchema>;
export {};
