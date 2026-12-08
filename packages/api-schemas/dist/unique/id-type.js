// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const UniqueIdTypeSchemaKnownMembers = z.enum([
    "ein",
    "secCik",
    "israelCompanyNumber",
    "ukCompanyNumber",
    "irelandCompanyNumber",
    "japanCryptoAssetExchangeRegistration",
    "ukraineEdrpou",
    "australiaAbn",
    "canadaBusinessNumber",
    "franceSiren",
    "belgiumEnterpriseNumber",
    "chinaUnifiedSocialCreditCode",
    "indiaCin",
    "brazilCnpj",
    "koreaBusinessRegistrationNumber",
    "swissUid",
    "vietnamTaxCode",
    "peruRuc",
    "nmlsId",
    "swedenOrganisationsnummer",
    "norwayOrgNr",
    "denmarkCvr",
    "polandKrs",
    "polandNip",
    "polandRegon",
    "portugalNipc",
    "italyPartitaIva",
    "spainCif",
    "euid",
    "ticker",
    "lei",
    "duns",
    "isin",
    "cusip",
    "crd",
    "firmCrd",
    "secAdviserFileNumber",
    "secPrivateFundId",
    "npi",
    "cmsCcn",
    "usptoPractitioner",
    "nyAttorneyRegistration",
    "ipedsUnitId",
    "ncesSchoolId",
    "ncesLeaId",
    "ncesPssId",
    "orcid",
    "fdicCert",
    "ncuaCharter",
    "rssd",
    "holdingCompanyRssd",
    "naicCompanyCode",
]);
/**
 * External identifier type that maps an owner to a well-known registry id.
 *
 * @openapiSchema UniqueIdType
 * @contractShape unique.id-type
 * @contractRole canonical
 */
export const UniqueIdTypeSchema = Object.assign(z.union([UniqueIdTypeSchemaKnownMembers, z.string()]), { enum: UniqueIdTypeSchemaKnownMembers.enum });
