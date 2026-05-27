import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { scrapePage } from './scraper.js';

const server = new McpServer({
  name: 'mcp-scraper',
  version: '1.0.0',
});

server.tool(
  'scrape_url',
  'Scrape the content of a web page and return structured text',
  { url: z.string().url().describe('The URL to scrape') },
  async ({ url }) => {
    try {
      const { title, content } = await scrapePage(url);
      return {
        content: [{ type: 'text', text: content }],
      };
    } catch (err) {
      return {
        content: [{ type: 'text', text: `Error scraping ${url}: ${err.message}` }],
        isError: true,
      };
    }
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
