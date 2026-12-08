import { z } from "zod/v4";
/**
 * The final IPO prospectus a registrant filed on SEC EDGAR.
 *
 * @openapiSchema SecListingProspectus
 * @contractShape sec.listing-prospectus
 * @contractRole canonical
 */
export declare const SecListingProspectusSchema: z.ZodObject<{
    accessionNumber: z.ZodString;
    documentUrl: z.ZodString;
    filingDate: z.ZodISODate;
    form: z.ZodString;
}, z.core.$strip>;
export interface SecListingProspectusSchemaInput extends z.input<typeof SecListingProspectusSchema> {
}
export type SecListingProspectus = z.infer<typeof SecListingProspectusSchema>;
