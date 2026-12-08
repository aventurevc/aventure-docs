import { z } from "zod/v4";
declare const IncomingUpdateCollaboratorSchemaDefinition: z.ZodObject<{
    email: z.ZodEmail;
    name: z.ZodString;
}, z.core.$strip>;
type IncomingUpdateCollaboratorDefinition = z.infer<typeof IncomingUpdateCollaboratorSchemaDefinition>;
export interface IncomingUpdateCollaboratorSchemaInput extends z.input<typeof IncomingUpdateCollaboratorSchemaDefinition> {
}
/**
 * @openapiSchema IncomingUpdateCollaboratorInput
 * @endpoint POST /v1/incoming-updates/{recipientId}/collaborators
 * @contractShape incoming.update-collaborator
 * @contractRole canonical
 */
export declare const IncomingUpdateCollaboratorSchema: z.ZodType<IncomingUpdateCollaboratorDefinition, IncomingUpdateCollaboratorSchemaInput>;
export type IncomingUpdateCollaborator = z.infer<typeof IncomingUpdateCollaboratorSchema>;
export {};
//# sourceMappingURL=update-collaborator.d.ts.map