// Run the Google News Scraper on Apify and print the results.
//
//   npm install
//   APIFY_TOKEN=... node run_actor.mjs
//
// Actor: https://apify.com/viable_crewel/google-news-rss-scraper
import { ApifyClient } from 'apify-client';
import { writeFileSync } from 'node:fs';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "queries": [
        "artificial intelligence"
    ],
    "feedUrls": [
        "https://hnrss.org/frontpage"
    ]
};

const run = await client.actor('viable_crewel/google-news-rss-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`Got ${items.length} records`);

for (const item of items.slice(0, 10)) {
    console.log(item.title, '|', item.source, '|', item.publishedAt, '|', String(item.url ?? '').slice(0, 60));
}

writeFileSync('results.json', JSON.stringify(items, null, 2));
console.log('Saved results.json');
