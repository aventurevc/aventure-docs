import { z } from "zod/v4";
declare const TeamRequestRecipientContactSchemaDefinition: z.ZodObject<{
    email: z.ZodString;
    id: z.ZodUUID;
    invitedByType: z.ZodString;
    name: z.ZodString;
    recipientId: z.ZodUUID;
    revokedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    role: z.ZodString;
    verifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type TeamRequestRecipientContactDefinition = z.infer<typeof TeamRequestRecipientContactSchemaDefinition>;
export interface TeamRequestRecipientContactSchemaInput extends z.input<typeof TeamRequestRecipientContactSchemaDefinition> {
}
/**
 * @openapiSchema TeamRequestRecipientContact
 * @contractShape team.request-recipient-contact
 * @contractRole canonical
 */
export declare const TeamRequestRecipientContactSchema: z.ZodType<TeamRequestRecipientContactDefinition, TeamRequestRecipientContactSchemaInput>;
export type TeamRequestRecipientContact = z.infer<typeof TeamRequestRecipientContactSchema>;
/**
 * @deprecated Use TeamRequestRecipientContactSchema instead.
 * @openapiSchema TeamRequestRecipientContact
 * @contractShape team.request-recipient-contact
 * @contractRole projection
 */
export { TeamRequestRecipientContactSchema as PortfolioUpdateRecipientContactSchema, type TeamRequestRecipientContact as PortfolioUpdateRecipientContact, type TeamRequestRecipientContactSchemaInput as PortfolioUpdateRecipientContactSchemaInput, };
