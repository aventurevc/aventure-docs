import { z } from "zod/v4";
declare const PortfolioCompanyCreateSchemaDefinition: z.ZodObject<{
    cohort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contact: z.ZodArray<z.ZodType<{
        email: string;
        isPrimary: boolean;
        name: string;
        personEntityId?: string | null | undefined;
        roleTitle?: string | null | undefined;
    }, import("../team/relationship-contact-create.ts").TeamRelationshipContactCreateSchemaInput, z.core.$ZodTypeInternals<{
        email: string;
        isPrimary: boolean;
        name: string;
        personEntityId?: string | null | undefined;
        roleTitle?: string | null | undefined;
    }, import("../team/relationship-contact-create.ts").TeamRelationshipContactCreateSchemaInput>>>;
    creationKey: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    name: z.ZodString;
    notes: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ownerUserId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    stage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        ACTIVE: "ACTIVE";
        ARCHIVED: "ARCHIVED";
        EXITED: "EXITED";
    }>, z.ZodString]> & {
        enum: {
            ACTIVE: "ACTIVE";
            ARCHIVED: "ARCHIVED";
            EXITED: "EXITED";
        };
    };
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioCompanyCreateDefinition = z.infer<typeof PortfolioCompanyCreateSchemaDefinition>;
export interface PortfolioCompanyCreateSchemaInput extends z.input<typeof PortfolioCompanyCreateSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioCompanyCreate
 * @contractShape portfolio.company-create
 * @contractRole canonical
 */
export declare const PortfolioCompanyCreateSchema: z.ZodType<PortfolioCompanyCreateDefinition, PortfolioCompanyCreateSchemaInput>;
export type PortfolioCompanyCreate = z.infer<typeof PortfolioCompanyCreateSchema>;
export {};
