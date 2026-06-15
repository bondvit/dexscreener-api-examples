/**
 * dexscreener-scraper — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/dexscreener-scraper
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "mode": "search",
    "queries": [
        "PEPE",
        "bitcoin"
    ],
    "pairAddresses": [
        "ethereum/0x0d4a11d5EEaaC28EC3F61d100daF4d40471f1852"
    ],
    "maxItems": 100,
    "minLiquidityUsd": 0,
    "minVolumeUsd24h": 0
};

const run = await client.actor('bovi/dexscreener-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
