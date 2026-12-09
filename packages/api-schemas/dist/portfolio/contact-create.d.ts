import { z } from "zod/v4";
declare const PortfolioContactCreateSchemaDefinition: z.ZodObject<{
    email: z.ZodEmail;
    isPrimary: z.ZodBoolean;
    name: z.ZodString;
    personEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    roleTitle: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioContactCreateDefinition = z.infer<typeof PortfolioContactCreateSchemaDefinition>;
export interface PortfolioContactCreateSchemaInput extends z.input<typeof PortfolioContactCreateSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioContactCreate
 * @contractShape portfolio.contact-create
 * @contractRole canonical
 */
export declare const PortfolioContactCreateSchema: z.ZodType<PortfolioContactCreateDefinition, PortfolioContactCreateSchemaInput>;
export type PortfolioContactCreate = z.infer<typeof PortfolioContactCreateSchema>;
export {};
