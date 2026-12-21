// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamContactSourceTypeSchemaKnownMembers = z.enum([
    "MEMBER",
    "NDA_SIGNER",
    "SUBMITTER",
    "VIEWER",
]);
/**
 * Kind of source that knows a contact: MEMBER is an active team member; NDA_SIGNER signed a workspace NDA; SUBMITTER sent files to a file request; VIEWER confirmed the address with a code on a share link.
 *
 * @openapiSchema TeamContactSourceType
 * @contractShape team.contact-source-type
 * @contractRole canonical
 */
export const TeamContactSourceTypeSchema = Object.assign(z.union([TeamContactSourceTypeSchemaKnownMembers, z.string()]), { enum: TeamContactSourceTypeSchemaKnownMembers.enum });
