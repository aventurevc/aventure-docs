import { z } from "zod/v4";
declare const UniqueIdSchemaDefinition: z.ZodObject<{
    createdAt: z.ZodISODateTime;
    effectiveFrom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    effectiveTo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodInt;
    identifier: z.ZodString;
    idType: z.ZodUnion<readonly [z.ZodEnum<{
        australiaAbn: "australiaAbn";
        belgiumEnterpriseNumber: "belgiumEnterpriseNumber";
        brazilCnpj: "brazilCnpj";
        canadaBusinessNumber: "canadaBusinessNumber";
        chinaUnifiedSocialCreditCode: "chinaUnifiedSocialCreditCode";
        cmsCcn: "cmsCcn";
        crd: "crd";
        cusip: "cusip";
        denmarkCvr: "denmarkCvr";
        duns: "duns";
        ein: "ein";
        euid: "euid";
        fdicCert: "fdicCert";
        firmCrd: "firmCrd";
        franceSiren: "franceSiren";
        holdingCompanyRssd: "holdingCompanyRssd";
        indiaCin: "indiaCin";
        ipedsUnitId: "ipedsUnitId";
        irelandCompanyNumber: "irelandCompanyNumber";
        isin: "isin";
        israelCompanyNumber: "israelCompanyNumber";
        italyPartitaIva: "italyPartitaIva";
        japanCryptoAssetExchangeRegistration: "japanCryptoAssetExchangeRegistration";
        koreaBusinessRegistrationNumber: "koreaBusinessRegistrationNumber";
        lei: "lei";
        naicCompanyCode: "naicCompanyCode";
        ncesLeaId: "ncesLeaId";
        ncesPssId: "ncesPssId";
        ncesSchoolId: "ncesSchoolId";
        ncuaCharter: "ncuaCharter";
        nmlsId: "nmlsId";
        norwayOrgNr: "norwayOrgNr";
        npi: "npi";
        nyAttorneyRegistration: "nyAttorneyRegistration";
        orcid: "orcid";
        peruRuc: "peruRuc";
        polandKrs: "polandKrs";
        polandNip: "polandNip";
        polandRegon: "polandRegon";
        portugalNipc: "portugalNipc";
        rssd: "rssd";
        secAdviserFileNumber: "secAdviserFileNumber";
        secCik: "secCik";
        secPrivateFundId: "secPrivateFundId";
        spainCif: "spainCif";
        swedenOrganisationsnummer: "swedenOrganisationsnummer";
        swissUid: "swissUid";
        ticker: "ticker";
        ukCompanyNumber: "ukCompanyNumber";
        ukraineEdrpou: "ukraineEdrpou";
        usptoPractitioner: "usptoPractitioner";
        vietnamTaxCode: "vietnamTaxCode";
    }>, z.ZodString]> & {
        enum: {
            australiaAbn: "australiaAbn";
            belgiumEnterpriseNumber: "belgiumEnterpriseNumber";
            brazilCnpj: "brazilCnpj";
            canadaBusinessNumber: "canadaBusinessNumber";
            chinaUnifiedSocialCreditCode: "chinaUnifiedSocialCreditCode";
            cmsCcn: "cmsCcn";
            crd: "crd";
            cusip: "cusip";
            denmarkCvr: "denmarkCvr";
            duns: "duns";
            ein: "ein";
            euid: "euid";
            fdicCert: "fdicCert";
            firmCrd: "firmCrd";
            franceSiren: "franceSiren";
            holdingCompanyRssd: "holdingCompanyRssd";
            indiaCin: "indiaCin";
            ipedsUnitId: "ipedsUnitId";
            irelandCompanyNumber: "irelandCompanyNumber";
            isin: "isin";
            israelCompanyNumber: "israelCompanyNumber";
            italyPartitaIva: "italyPartitaIva";
            japanCryptoAssetExchangeRegistration: "japanCryptoAssetExchangeRegistration";
            koreaBusinessRegistrationNumber: "koreaBusinessRegistrationNumber";
            lei: "lei";
            naicCompanyCode: "naicCompanyCode";
            ncesLeaId: "ncesLeaId";
            ncesPssId: "ncesPssId";
            ncesSchoolId: "ncesSchoolId";
            ncuaCharter: "ncuaCharter";
            nmlsId: "nmlsId";
            norwayOrgNr: "norwayOrgNr";
            npi: "npi";
            nyAttorneyRegistration: "nyAttorneyRegistration";
            orcid: "orcid";
            peruRuc: "peruRuc";
            polandKrs: "polandKrs";
            polandNip: "polandNip";
            polandRegon: "polandRegon";
            portugalNipc: "portugalNipc";
            rssd: "rssd";
            secAdviserFileNumber: "secAdviserFileNumber";
            secCik: "secCik";
            secPrivateFundId: "secPrivateFundId";
            spainCif: "spainCif";
            swedenOrganisationsnummer: "swedenOrganisationsnummer";
            swissUid: "swissUid";
            ticker: "ticker";
            ukCompanyNumber: "ukCompanyNumber";
            ukraineEdrpou: "ukraineEdrpou";
            usptoPractitioner: "usptoPractitioner";
            vietnamTaxCode: "vietnamTaxCode";
        };
    };
    listingStanding: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        delisted: "delisted";
        listed: "listed";
        suspended: "suspended";
    }>, z.ZodString]> & {
        enum: {
            delisted: "delisted";
            listed: "listed";
            suspended: "suspended";
        };
    }>>;
    owner: z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>;
    shareClass: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    standingAsOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    updatedAt: z.ZodISODateTime;
    venue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type UniqueIdDefinition = z.infer<typeof UniqueIdSchemaDefinition>;
export interface UniqueIdSchemaInput extends z.input<typeof UniqueIdSchemaDefinition> {
}
/**
 * External identifier mapped to one owner (entity or person): for example a company's EIN, SEC CIK, or ticker symbol. Owner carries exactly one entityId or personId.
 *
 * @openapiSchema UniqueId
 * @contractShape unique.id
 * @contractRole canonical
 */
export declare const UniqueIdSchema: z.ZodType<UniqueIdDefinition, UniqueIdSchemaInput>;
export type UniqueId = z.infer<typeof UniqueIdSchema>;
export {};
