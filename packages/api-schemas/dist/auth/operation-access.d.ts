import { z } from "zod/v4";
/**
 * Current session access class: ordinary reads, explicit permissions, or admin.
 *
 * @openapiSchema AuthOperationAccess
 * @contractShape auth.operation-access
 * @contractRole canonical
 */
export declare const AuthOperationAccessSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type AuthOperationAccess = z.infer<typeof AuthOperationAccessSchema>;
