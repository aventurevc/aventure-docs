import { z } from "zod/v4";
/**
 * Data-engineering job to run or inspect.
 *
 * @openapiSchema DataEngineeringJobKey
 * @contractShape data.engineering-job-key
 * @contractRole canonical
 */
export declare const DataEngineeringJobKeySchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type DataEngineeringJobKey = z.infer<typeof DataEngineeringJobKeySchema>;
