import { z } from "zod/v4";
/**
 * @openapiSchema SearchAccountingReceipt
 * @contractShape search.accounting-receipt
 * @contractRole canonical
 */
export declare const SearchAccountingReceiptSchema: z.ZodObject<{
    executionId: z.ZodUUID;
    workId: z.ZodUUID;
}, z.core.$strip>;
export interface SearchAccountingReceiptSchemaInput extends z.input<typeof SearchAccountingReceiptSchema> {
}
export type SearchAccountingReceipt = z.infer<typeof SearchAccountingReceiptSchema>;
