import { z } from "zod/v4";
declare const TeamRequestInlineRecipientSchemaDefinition: z.ZodObject<{
    contactEmail: z.ZodOptional<z.ZodNullable<z.ZodEmail>>;
    contactName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    contactRoleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lifecycle: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        ARCHIVED: "ARCHIVED";
        CURRENT: "CURRENT";
        EXITED: "EXITED";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            ARCHIVED: "ARCHIVED";
            CURRENT: "CURRENT";
            EXITED: "EXITED";
            PROSPECTIVE: "PROSPECTIVE";
        };
    }>>;
    name: z.ZodString;
    personEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    relationshipStage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        BOTH: "BOTH";
        CURRENT: "CURRENT";
        PROSPECTIVE: "PROSPECTIVE";
    }>, z.ZodString]> & {
        enum: {
            BOTH: "BOTH";
            CURRENT: "CURRENT";
            PROSPECTIVE: "PROSPECTIVE";
        };
    }>>;
    relationshipType: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>>;
    targetType: z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        PERSON: "PERSON";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            PERSON: "PERSON";
        };
    };
    website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type TeamRequestInlineRecipientDefinition = z.infer<typeof TeamRequestInlineRecipientSchemaDefinition>;
export interface TeamRequestInlineRecipientSchemaInput extends z.input<typeof TeamRequestInlineRecipientSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestInlineRecipient
 * @contractShape team.request-inline-recipient
 * @contractRole canonical
 */
export declare const TeamRequestInlineRecipientSchema: z.ZodType<TeamRequestInlineRecipientDefinition, TeamRequestInlineRecipientSchemaInput>;
export type TeamRequestInlineRecipient = z.infer<typeof TeamRequestInlineRecipientSchema>;
export {};
