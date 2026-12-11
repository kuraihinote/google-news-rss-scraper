# Google News Scraper — Python & Node.js examples

Get Google News search results, topics and any RSS or Atom feed, past the 100-result limit, with optional publisher URLs — as JSON, CSV or Excel — by calling the **[Google News Scraper](https://apify.com/viable_crewel/google-news-rss-scraper)** on Apify from your own code.

This repository contains ready-to-run **Python** and **Node.js** examples. The scraper itself runs in the Apify cloud: no browser, proxies or servers to manage on your side.

[![Run on Apify](https://img.shields.io/badge/Run%20on-Apify-blue)](https://apify.com/viable_crewel/google-news-rss-scraper)

## What you can do with it

- Media monitoring and brand mentions
- News datasets for research or an LLM
- Track competitors in the news
- Turn any RSS feed into CSV / JSON

## Quick start (no code)

1. Open the Actor: **https://apify.com/viable_crewel/google-news-rss-scraper**
2. Click **Try for free** — the input is prefilled, so one click on **Start** shows real results in seconds.
3. Export the results as CSV, Excel or JSON.

## Quick start (code)

Get your API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).

**Python** ([examples/python/run_actor.py](examples/python/run_actor.py))

```bash
cd examples/python
pip install -r requirements.txt
export APIFY_TOKEN=your_token   # Windows PowerShell: $env:APIFY_TOKEN="your_token"
python run_actor.py
```

**Node.js** ([examples/node/run_actor.mjs](examples/node/run_actor.mjs))

```bash
cd examples/node
npm install
export APIFY_TOKEN=your_token
node run_actor.mjs
```

**cURL** — run and get the results as CSV in one request:

```bash
curl -X POST "https://api.apify.com/v2/acts/viable_crewel~google-news-rss-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN&format=csv" \
  -H "Content-Type: application/json" \
  -d '{"queries": ["artificial intelligence"], "feedUrls": ["https://hnrss.org/frontpage"]}'
```

## Example input

```json
{
    "queries": [
        "artificial intelligence"
    ],
    "feedUrls": [
        "https://hnrss.org/frontpage"
    ]
}
```

## Input reference

| Field | Type | Description |
|---|---|---|
| `queries` | array | Give at least one of queries, topics or feedUrls. Keywords to search on Google News, one per line. Google search operators work: "exact phrase", OR, -exclude, s… |
| `topics` | array | Optional. Google News sections to read: TOP (top stories), WORLD, NATION, BUSINESS, TECHNOLOGY, ENTERTAINMENT, SCIENCE, SPORTS, HEALTH. |
| `feedUrls` | array | Optional. Any RSS, Atom, RDF or JSON Feed URL, e.g. https://hnrss.org/frontpage. A website or blog address also works when the site advertises its feed. Google … |
| `language` | string | Language code of the Google News edition, e.g. en, de, fr, es, pt-BR, ja. |
| `country` | string | Two-letter country code of the Google News edition, e.g. US, GB, IN, DE, FR, BR. |
| `maxArticlesPerSource` | integer | Stop after this many articles for each query, topic or feed. 0 = all. Google News returns at most 100 articles per search; above 100 the Actor splits each searc… |
| `dateFrom` | string | Optional. Only articles published on or after this date: a date like 2026-11-01, or a period like "24 hours", "7 days" or "2 weeks". |
| `dateTo` | string | Optional. Only articles published on or before this date, e.g. 2026-11-30. |
| `keywords` | string | Optional. Keep only articles whose title, description or content contains all these words (case-insensitive). Most useful for RSS feeds. |
| `resolvePublisherUrls` | boolean | Google News links point to news.google.com. Turn this on to get each article's real URL on the publisher's site in "url". Slower: about one extra request per ar… |
| `onlyNewArticles` | boolean | Output only articles not delivered by previous runs (per query, topic or feed). Schedule the Actor to get a feed of new articles. |
| `maxConcurrency` | integer | How many queries, topics and feeds to read at the same time. |

## Example output (one record)

```json
{
  "sourceType": "google_news",
  "input": "electric vehicles",
  "title": "Why China's Electric Cars Are So Popular in Europe",
  "url": "https://www.nytimes.com/2026/12/08/business/leapmotor-stellantis-fiat-ev-china.html",
  "googleNewsUrl": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxP...?oc=5",
  "publisher": "The New York Times",
  "publisherUrl": "https://www.nytimes.com",
  "publishedAt": "2026-12-08T10:01:46Z",
  "description": null,
  "content": null,
  "author": null,
  "categories": [],
  "imageUrl": null,
  "relatedArticles": [
    {
      "title": "Europe's EV makers brace for Chinese rivals",
      "publisher": "Reuters",
      "googleNewsUrl": "https://news.google.com/rss/articles/..."
    }
  ],
  "articleId": "CBMiiwFBVV95cUxP...",
  "feedTitle": "\"electric vehicles\" - Google News",
  "language": "en",
  "country": "US",
  "scrapedAt": "2026-12-09T12:00:00Z"
}
```

## n8n workflow

Ready-to-import n8n workflow using the official Apify node (`@apify/n8n-nodes-apify`):

- [Google News brand mentions to Slack hourly](workflows/n8n/google-news-mentions-to-slack.json)

In n8n: **Workflows > Import from file**, add your Apify API credential, then follow the sticky note. No keys are stored in the file.

## Make scenario

Make blueprint (Apify "Watch Actor Runs" > "Get Dataset Items" > Google Sheets "Add a Row"):

- [google-news-rss-scraper.blueprint.json](workflows/make/google-news-rss-scraper.blueprint.json)

In Make: create a scenario, then **... > Import Blueprint**, pick the file, connect your own Apify and Google accounts and choose the sheet. No keys are stored in the file.

## Pricing

Pay per result: **$1.30 per 1,000 articles**, plus a tiny start fee. No subscription; failed sources cost nothing. New Apify accounts get free monthly credit to try it.

## More

- Full documentation and live runs: **https://apify.com/viable_crewel/google-news-rss-scraper**
- Works with n8n, Make, Zapier, Google Sheets, webhooks and the Apify MCP server for AI agents.
- Issues with the scraper itself: open an issue on the [Actor page](https://apify.com/viable_crewel/google-news-rss-scraper/issues).

## License

The example code in this repository is MIT licensed.
