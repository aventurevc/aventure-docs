import { z } from "zod/v4";
declare const TeamRequestRecipientAdditionSchemaDefinition: z.ZodObject<{
    inlineRecipient: z.ZodArray<z.ZodType<{
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipStage?: string | null | undefined;
        relationshipType?: string[] | null | undefined;
        targetType: string;
        website?: string | null | undefined;
    }, import("./request-inline-recipient.ts").TeamRequestInlineRecipientSchemaInput, z.core.$ZodTypeInternals<{
        contactEmail?: string | null | undefined;
        contactName?: string | null | undefined;
        contactRoleTitle?: string | null | undefined;
        name: string;
        personEntityId?: string | null | undefined;
        relationshipStage?: string | null | undefined;
        relationshipType?: string[] | null | undefined;
        targetType: string;
        website?: string | null | undefined;
    }, import("./request-inline-recipient.ts").TeamRequestInlineRecipientSchemaInput>>>;
    relationshipId: z.ZodArray<z.ZodUUID>;
}, z.core.$strip>;
type TeamRequestRecipientAdditionDefinition = z.infer<typeof TeamRequestRecipientAdditionSchemaDefinition>;
export interface TeamRequestRecipientAdditionSchemaInput extends z.input<typeof TeamRequestRecipientAdditionSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestRecipientAddition
 * @contractShape team.request-recipient-addition
 * @contractRole canonical
 */
export declare const TeamRequestRecipientAdditionSchema: z.ZodType<TeamRequestRecipientAdditionDefinition, TeamRequestRecipientAdditionSchemaInput>;
export type TeamRequestRecipientAddition = z.infer<typeof TeamRequestRecipientAdditionSchema>;
export {};
