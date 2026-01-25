# Amazon Beauty Leaderboard

Track top performers in Amazon US Beauty & Personal Care category.

## Purpose

Collect monthly data on:
- **Best Sellers** - Top 15 established leaders
- **Movers & Shakers** - Top 15 trending products (aggregated from daily data)

Output includes product details and A+ content presence for PDP analysis.

## Data Structure

```
data/
├── best-sellers/
│   └── 2026-01.json        # Monthly best sellers snapshot
├── movers-shakers/
│   ├── daily/
│   │   ├── 2026-01-01.json # Daily trending products
│   │   ├── 2026-01-02.json
│   │   └── ...
│   └── 2026-01.json        # Monthly aggregation
└── combined/
    └── 2026-01.json        # Both lists merged
```

## Output Format

```json
{
  "period": "2026-01",
  "category": "Beauty & Personal Care",
  "source": "combined",
  "scrapedAt": "2026-02-01T08:00:00Z",
  "bestSellers": [
    {
      "rank": 1,
      "asin": "B0XXXXXX",
      "title": "Product Name",
      "brand": "Brand",
      "price": 24.99,
      "rating": 4.5,
      "reviewCount": 12500,
      "hasAplus": true,
      "url": "https://amazon.com/dp/B0XXXXXX"
    }
  ],
  "moversShakers": [
    {
      "rank": 1,
      "asin": "B0YYYYYY",
      "title": "Trending Product",
      "percentChange": 450,
      "appearances": 28,
      "hasAplus": true,
      "url": "https://amazon.com/dp/B0YYYYYY"
    }
  ],
  "asins": {
    "bestSellers": ["B0XXXXXX", "B0XXXXXY", ...],
    "moversShakers": ["B0YYYYYY", "B0YYYYYZ", ...]
  }
}
```

## Quick Start

### 1. Setup n8n Workflows

See [n8n/README.md](n8n/README.md) for detailed instructions.

```bash
# Import workflows into n8n
# 1. workflow-daily-movers.json     (runs daily)
# 2. workflow-monthly-bestsellers.json (runs 1st of month)
# 3. workflow-enrich-aplus.json     (manual, optional)
```

### 2. Configure ScrapingBee

Add your API key to n8n credentials.

### 3. Activate Schedules

- Daily at 6 AM UTC: Movers & Shakers scrape
- Monthly 1st at 8 AM UTC: Best Sellers + Aggregation

## Supabase Integration

Data stored here syncs to Supabase for PDP analysis.

**Tables:**
- `leaderboard_best_sellers`
- `leaderboard_movers_shakers`
- `leaderboard_products` (enriched product data)

*Sync workflow to be configured separately.*

## Configuration

### Amazon URLs

Edit `config/amazon-urls.json` to change:
- Category (default: Beauty & Personal Care)
- Region (default: US)
- Number of products to track

### HTML Selectors

Edit `config/selectors.json` if Amazon changes their HTML structure.

## Cost Estimate

Using ScrapingBee:

| Task | Frequency | Monthly Credits |
|------|-----------|-----------------|
| Movers & Shakers | 30 days × 10 | ~300 |
| Best Sellers | 1 × 5 | ~5 |
| A+ Enrichment | 30 ASINs × 5 | ~150 |
| **Total** | | **~455 credits** |

Fits within most ScrapingBee plans.

## Files

```
leaderboard/
├── config/
│   ├── amazon-urls.json    # URLs and category config
│   └── selectors.json      # HTML parsing selectors
├── data/                   # Scraped data (gitignored in production)
├── n8n/
│   ├── workflow-daily-movers.json
│   ├── workflow-monthly-bestsellers.json
│   ├── workflow-enrich-aplus.json
│   └── README.md
├── schemas/
│   ├── product.schema.json
│   └── leaderboard.schema.json
└── README.md
```

## Troubleshooting

### No products scraped

1. Check ScrapingBee credits/quota
2. Test URL manually in browser
3. Update selectors if Amazon changed HTML

### Wrong products

Verify category URL matches intended category at amazon.com

### Missing A+ data

A+ enrichment is optional and runs separately. Trigger manually after monthly aggregation.
