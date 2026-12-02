# woocommerce-scraper-mcp

MCP server for extracting WooCommerce product catalogs, variants, and WordPress plugins via Apify.

- Actor page & pricing: [jvon/woocommerce-scraper](https://apify.com/jvon/woocommerce-scraper)
- Transport: Apify Standby HTTP with async run fallback

## Prerequisites

- Node.js 18+
- `APIFY_TOKEN` from [Apify](https://apify.com?fpr=jvon) (Console -> Settings -> Integrations)

## Installation (Claude Desktop, Cursor, Claude Code)

```json
{
  "mcpServers": {
    "woocommerce-scraper-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "woocommerce-scraper-mcp"
      ],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

## Remote HTTP MCP Endpoint

Clients supporting remote Streamable HTTP MCP servers can connect directly without local Node execution:

- URL: `https://jvon--woocommerce-scraper.apify.actor/mcp`
- Header: `Authorization: Bearer <YOUR_APIFY_TOKEN>`

## Tools

### `scrape_woocommerce_catalog`

Extract WooCommerce product catalogs, variants, pricing, and WordPress plugin stacks.

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :---: | :--- | :--- |
| `storeUrl` | `string` | Yes | - | Storefront URL or domain |
| `maxProducts` | `integer` | No | `25` | Maximum products to return |

## Multi-Platform Storefront Hub

If you need all 9 storefront catalog extractors in a single server, see [`ecom-mcp`](https://www.npmjs.com/package/ecom-mcp).

## License

MIT
