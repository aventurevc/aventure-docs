import { z } from "zod/v4";
/**
 * A queued or running ingest run that is refreshing this record's filing-backed values from its public registry. Values it writes appear on later reads of the record.
 *
 * @openapiSchema SourceRefresh
 * @contractShape source.refresh
 * @contractRole canonical
 */
export declare const SourceRefreshSchema: z.ZodObject<{
    jobKey: z.ZodUnion<readonly [z.ZodEnum<{
        "accelerator-portfolio-ingest": "accelerator-portfolio-ingest";
        "agent-suggestions-refresh": "agent-suggestions-refresh";
        "discourse-capture-ingest": "discourse-capture-ingest";
        "email-action-inbox": "email-action-inbox";
        "estimate-revenue-headcount": "estimate-revenue-headcount";
        "fdic-bank-ingest": "fdic-bank-ingest";
        "federal-award-ingest": "federal-award-ingest";
        "identity-ingest": "identity-ingest";
        "insurer-ingest": "insurer-ingest";
        "integrity-acquisition-repair": "integrity-acquisition-repair";
        "multiples-ingest": "multiples-ingest";
        "ncua-credit-union-ingest": "ncua-credit-union-ingest";
        "news-intake-review-replay": "news-intake-review-replay";
        "public-market-ingest": "public-market-ingest";
        "rss-upsert": "rss-upsert";
        "sec-ingest": "sec-ingest";
        "signal-crawl-sweep": "signal-crawl-sweep";
        "signal-linkedin-voi": "signal-linkedin-voi";
        "signal-priors-refresh": "signal-priors-refresh";
        "signal-secondary-sweep": "signal-secondary-sweep";
        "x-signal": "x-signal";
    }>, z.ZodString]> & {
        enum: {
            "accelerator-portfolio-ingest": "accelerator-portfolio-ingest";
            "agent-suggestions-refresh": "agent-suggestions-refresh";
            "discourse-capture-ingest": "discourse-capture-ingest";
            "email-action-inbox": "email-action-inbox";
            "estimate-revenue-headcount": "estimate-revenue-headcount";
            "fdic-bank-ingest": "fdic-bank-ingest";
            "federal-award-ingest": "federal-award-ingest";
            "identity-ingest": "identity-ingest";
            "insurer-ingest": "insurer-ingest";
            "integrity-acquisition-repair": "integrity-acquisition-repair";
            "multiples-ingest": "multiples-ingest";
            "ncua-credit-union-ingest": "ncua-credit-union-ingest";
            "news-intake-review-replay": "news-intake-review-replay";
            "public-market-ingest": "public-market-ingest";
            "rss-upsert": "rss-upsert";
            "sec-ingest": "sec-ingest";
            "signal-crawl-sweep": "signal-crawl-sweep";
            "signal-linkedin-voi": "signal-linkedin-voi";
            "signal-priors-refresh": "signal-priors-refresh";
            "signal-secondary-sweep": "signal-secondary-sweep";
            "x-signal": "x-signal";
        };
    };
    runId: z.ZodUUID;
    status: z.ZodUnion<readonly [z.ZodEnum<{
        cancelled: "cancelled";
        failed: "failed";
        requested: "requested";
        running: "running";
        stopped: "stopped";
        succeeded: "succeeded";
    }>, z.ZodString]> & {
        enum: {
            cancelled: "cancelled";
            failed: "failed";
            requested: "requested";
            running: "running";
            stopped: "stopped";
            succeeded: "succeeded";
        };
    };
}, z.core.$strip>;
export interface SourceRefreshSchemaInput extends z.input<typeof SourceRefreshSchema> {
}
export type SourceRefresh = z.infer<typeof SourceRefreshSchema>;
