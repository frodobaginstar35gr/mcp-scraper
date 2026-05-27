# mcp-scraper

A Model Context Protocol (MCP) tool that gives Claude browser scraping capabilities via Playwright. Point Claude at any URL and it extracts structured content — headings, paragraphs, lists, tables — ready to work with.

## How it works

```
You: "scrape this URL for me: ..."
  → Claude calls scrape_url tool
  → Playwright launches headless Chromium
  → Page loads, content is extracted
  → Structured text returned to Claude
```

## Stack

- **[Playwright](https://playwright.dev/)** — headless Chromium for real browser rendering
- **[MCP SDK](https://github.com/modelcontextprotocol/typescript-sdk)** — Model Context Protocol server
- **Node.js** — runtime

## Setup

**1. Install dependencies**
```bash
npm install
```

**2. Install Chromium**
```bash
npm run install-browsers
```

**3. Register with Claude Code**

Add to `~/.claude/.mcp.json`:
```json
{
  "mcpServers": {
    "mcp-scraper": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-scraper/server.js"]
    }
  }
}
```

**4. Restart Claude Code** — the `scrape_url` tool is now available natively.

## Usage

Once registered, just give Claude a URL:

> "Scrape the content from this page: https://example.com"

Claude will call `scrape_url` and return structured text with headings, paragraphs, lists, and tables preserved.

## Project structure

```
mcp-scraper/
├── server.js     # MCP server — exposes scrape_url tool
├── scraper.js    # Playwright extraction logic
└── package.json
```

## Tool reference

### `scrape_url`

| Parameter | Type   | Description       |
|-----------|--------|-------------------|
| `url`     | string | The URL to scrape |

Returns structured markdown-style text extracted from the page.
