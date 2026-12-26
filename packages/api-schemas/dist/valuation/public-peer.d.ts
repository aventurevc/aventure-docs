import { z } from "zod/v4";
declare const ValuationPublicPeerSchemaDefinition: z.ZodObject<{
    entityId: z.ZodUUID;
    impliedEquityValueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    marketValueToRevenue: z.ZodNumber;
    name: z.ZodString;
    priceDate: z.ZodISODate;
    revenueGrowthPct: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    slug: z.ZodString;
    ticker: z.ZodString;
}, z.core.$strip>;
type ValuationPublicPeerDefinition = z.infer<typeof ValuationPublicPeerSchemaDefinition>;
export interface ValuationPublicPeerSchemaInput extends z.input<typeof ValuationPublicPeerSchemaDefinition> {
}
/**
 * A listed company with a recent share price and trailing annual revenue.
 *
 * @openapiSchema ValuationPublicPeer
 * @contractShape valuation.public-peer
 * @contractRole canonical
 */
export declare const ValuationPublicPeerSchema: z.ZodType<ValuationPublicPeerDefinition, ValuationPublicPeerSchemaInput>;
export type ValuationPublicPeer = z.infer<typeof ValuationPublicPeerSchema>;
export {};
