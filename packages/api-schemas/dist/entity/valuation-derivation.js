// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityValuationDerivationSchemaKnownMembers = z.enum([
    "stored",
    "derivedFromPreAndRaised",
    "derivedFromPostMinusRaised",
    "reportedAssumedPost",
]);
/**
 * How the point's valuationPostMoney and valuationPreMoney were obtained.
 *
 * @openapiSchema EntityValuationDerivation
 * @contractShape entity.valuation-derivation
 * @contractRole canonical
 */
export const EntityValuationDerivationSchema = Object.assign(z.union([EntityValuationDerivationSchemaKnownMembers, z.string()]), { enum: EntityValuationDerivationSchemaKnownMembers.enum });
