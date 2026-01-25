# n8n Workflows for Amazon Leaderboard

## Overview

Three workflows to scrape and aggregate Amazon Beauty & Personal Care leaderboard data.

## Workflows

### 1. `workflow-daily-movers.json` - Daily Movers & Shakers

**Schedule:** Daily at 6 AM UTC

**What it does:**
1. Fetches Movers & Shakers page (2 pages) via ScrapingBee
2. Parses HTML to extract top 50 trending products
3. Saves to `data/movers-shakers/daily/YYYY-MM-DD.json`

**Credits used:** ~10-30 per run (2 pages × 5-15 credits)

---

### 2. `workflow-monthly-bestsellers.json` - Monthly Best Sellers & Aggregation

**Schedule:** 1st of each month at 8 AM UTC

**What it does:**
1. Fetches Best Sellers page via ScrapingBee
2. Parses HTML to extract top 15 best sellers
3. Aggregates all daily Movers & Shakers into monthly top 15
4. Creates combined JSON with both lists
5. Saves to:
   - `data/best-sellers/YYYY-MM.json`
   - `data/movers-shakers/YYYY-MM.json`
   - `data/combined/YYYY-MM.json`

**Credits used:** ~5-15 per run

---

### 3. `workflow-enrich-aplus.json` - A+ Content Enrichment

**Schedule:** Manual (run after monthly aggregation)

**What it does:**
1. Takes list of ASINs from combined data
2. Fetches each product page (rate-limited)
3. Checks for A+ content presence
4. Returns enrichment data to update JSON files

**Credits used:** ~5-15 per ASIN

---

## Setup Instructions

### 1. Import Workflows

1. Open n8n
2. Go to **Workflows** → **Import from File**
3. Import each `.json` file

### 2. Configure ScrapingBee Credentials

1. Go to **Credentials** → **Add Credential**
2. Select **HTTP Query Auth**
3. Name: `ScrapingBee API`
4. Add parameter:
   - Name: `api_key`
   - Value: `YOUR_SCRAPINGBEE_API_KEY`

### 3. Update Credential References

In each workflow, update the HTTP Request nodes:
1. Click the node
2. Under **Credentials**, select your `ScrapingBee API` credential

### 4. Configure File Paths

The workflows save files to `/data/...` paths. Update these based on your setup:

**Option A: Local filesystem**
```
/path/to/eyeeye/leaderboard/data/...
```

**Option B: n8n's local storage**
Use n8n's built-in file storage

**Option C: Cloud storage**
Replace `readWriteFile` nodes with S3, Google Drive, etc.

### 5. Activate Workflows

1. Open each workflow
2. Toggle **Active** to ON
3. Verify schedule times are correct for your timezone

---

## Customization

### Change Category

Edit the URLs in the HTTP Request nodes:

| Category | Best Sellers URL | Movers URL |
|----------|-----------------|------------|
| Beauty | `/zgbs/beauty` | `/gp/movers-and-shakers/beauty` |
| Electronics | `/zgbs/electronics` | `/gp/movers-and-shakers/electronics` |
| Home | `/zgbs/home-garden` | `/gp/movers-and-shakers/home-garden` |

### Adjust Top N

In the Code nodes, change `.slice(0, 15)` to your desired number.

### Add Supabase Sync

Add a Supabase node after saving JSON:
1. Add **Supabase** node
2. Configure with your project URL and API key
3. Use **Insert** or **Upsert** operation

---

## Troubleshooting

### "No products found"

Amazon may have changed their HTML structure. Check:
1. Run manually and inspect the raw HTML output
2. Update selectors in `config/selectors.json`
3. Update parsing logic in Code nodes

### Rate limiting

If ScrapingBee returns errors:
1. Increase `wait` parameter (e.g., 5000ms)
2. Enable `premium_proxy` for better success
3. Reduce scraping frequency

### Credits running out

Monitor usage at [app.scrapingbee.com](https://app.scrapingbee.com):
- Daily M&S: ~300 credits/month
- Monthly BS: ~15 credits/month
- A+ enrichment: ~225 credits/month (15 products)
- **Total:** ~540 credits/month

---

## Data Output Examples

### Daily Movers & Shakers
```json
{
  "period": "2026-01",
  "date": "2026-01-25",
  "category": "Beauty & Personal Care",
  "source": "movers-shakers",
  "scrapedAt": "2026-01-25T06:00:00Z",
  "products": [...]
}
```

### Monthly Combined
```json
{
  "period": "2026-01",
  "category": "Beauty & Personal Care",
  "source": "combined",
  "bestSellers": [...],
  "moversShakers": [...],
  "asins": {
    "bestSellers": ["B0XXX", ...],
    "moversShakers": ["B0YYY", ...]
  }
}
```
