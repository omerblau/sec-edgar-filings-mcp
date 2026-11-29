# SEC EDGAR Filings & Form D Search (Zero Proxy, MCP Ready)

Search the official **SEC EDGAR full-text search** for any keyword, company, or phrase and get structured filing records — **form type, filing date, company names, CIKs, SIC codes, accession numbers, and direct SEC archive URLs.** No proxies, no API key, no login.

Built for **VCs and deal-sourcing teams, investment analysts, B2B sales, compliance teams, journalists, and AI agents** that need fast access to US public and private-company filings.

## Popular use cases
- **Private fundraising leads (Form D):** find startups that just raised money in your sector — e.g. `"artificial intelligence"` + form `D`.
- **Public company research:** search `10-K`, `10-Q`, and `8-K` text for risk factors, products, or competitors.
- **IPO tracking:** monitor new `S-1` filings mentioning a keyword.
- **M&A and event monitoring:** schedule daily `8-K` searches for an industry term.
- **AI agents (MCP):** let Claude, Cursor, or an n8n/LangChain agent pull filings as structured context.

## Input
| Field | Type | Description |
|---|---|---|
| `query` | String | Keyword, company name, or exact phrase (use quotes for phrases) |
| `forms` | Array | Form types, e.g. `["D"]`, `["10-K", "8-K"]`, `["S-1"]` |
| `maxResults` | Integer | 1–100 filing records (default 20) |

```json
{
  "query": "\"generative AI\"",
  "forms": ["D"],
  "maxResults": 50
}
```

## Output example
```json
{
  "id": "0001234567-26-000123:primary_doc.xml",
  "adsh": "0001234567-26-000123",
  "form": "D",
  "fileDate": "2026-11-25",
  "displayNames": ["Example AI Labs, Inc.  (CIK 0001234567)"],
  "ciks": ["0001234567"],
  "sics": [],
  "secUrl": "https://www.sec.gov/Archives/edgar/data/1234567/000123456726000123/0001234567-26-000123-index.htm"
}
```

## Pricing (Pay-Per-Event)
- **`$0.002` per filing record** (`filing-record`). 50 filings cost about \$0.10.

## API & MCP integration
- **Actor ID:** `omerblau/sec-edgar-filings-mcp`
- **Sync REST API:** `POST https://api.apify.com/v2/acts/omerblau~sec-edgar-filings-mcp/run-sync-get-dataset-items?token=YOUR_TOKEN`
- **MCP:** callable as a tool through the Apify MCP server (`https://mcp.apify.com`).
- **Scheduling:** run daily and send new Form D filings to Slack, Google Sheets, or your CRM with Apify integrations.

## FAQ
**Where does the data come from?** Directly from the SEC's official EDGAR full-text search service (efts.sec.gov), with a compliant User-Agent.
**Which filings are covered?** EDGAR full-text search covers filings from 2001 onward.
**Do I need proxies or an API key?** No.
