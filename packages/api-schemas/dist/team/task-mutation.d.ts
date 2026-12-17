import { z } from "zod/v4";
declare const TeamTaskMutationSchemaDefinition: z.ZodObject<{
    allowedExtension: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    column: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        archived?: boolean | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required?: boolean | undefined;
        sectionLabel?: string | null | undefined;
        selectOption?: string[] | undefined;
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("../vault/table-column-input.ts").VaultTableColumnInputSchemaInput, z.core.$ZodTypeInternals<{
        archived?: boolean | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required?: boolean | undefined;
        sectionLabel?: string | null | undefined;
        selectOption?: string[] | undefined;
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("../vault/table-column-input.ts").VaultTableColumnInputSchemaInput>>>>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    dueAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expectedUpdatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    expiresAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    folderId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    instructions: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxFileBytes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    periodEnd: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    periodStart: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    requiresEmailOtp: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        CLOSED: "CLOSED";
        REVOKED: "REVOKED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            CLOSED: "CLOSED";
            REVOKED: "REVOKED";
        };
    }>>;
    tableId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamTaskMutationDefinition = z.infer<typeof TeamTaskMutationSchemaDefinition>;
export interface TeamTaskMutationSchemaInput extends z.input<typeof TeamTaskMutationSchemaDefinition> {
}
/**
 * @openapiSchema TeamTaskMutation
 * @contractShape team.task-mutation
 * @contractRole canonical
 */
export declare const TeamTaskMutationSchema: z.ZodType<TeamTaskMutationDefinition, TeamTaskMutationSchemaInput>;
export type TeamTaskMutation = z.infer<typeof TeamTaskMutationSchema>;
export {};
