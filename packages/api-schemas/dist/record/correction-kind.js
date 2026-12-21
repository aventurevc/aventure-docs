// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * fixError corrects wrong or missing details; removeNonPublicDetail removes details the caller asserts are not public anywhere else
 *
 * @openapiSchema RecordCorrectionKind
 * @contractShape record.correction-kind
 * @contractRole canonical
 */
export const RecordCorrectionKindSchema = z.enum(["fixError", "removeNonPublicDetail"]);
