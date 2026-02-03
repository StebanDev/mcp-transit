#!/usr/bin/env node

import fetch from 'node-fetch';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import z from 'zod';

const MCP_HTTP_BASE = `http://localhost:${process.env.PORT ?? 3000}/mcp`;

const server = new McpServer({
  name: 'transit-mcp',
  version: '1.0.0',
});

server.registerTool(
  'get_next_arrival',
  {
    description: 'Returns the next arrival for a given stop and route',
    inputSchema: {
      stop: z.string().min(1),
      route: z.string().min(1),
    },
  },
  async (input) => {
    const res = await fetch(`${MCP_HTTP_BASE}/tool`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tool: 'get_next_arrival',
        input,
      }),
    }).then((r) => r.json());

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(res, null, 2),
        },
      ],
    };
  },
);

server.registerTool(
  'should_wait_for_bus',
  {
    description: 'Decides whether to wait for the bus or walk',
    inputSchema: {
      stop: z.string(),
      route: z.string(),
      maxWaitMinutes: z.number().min(1).max(60),
    },
  },
  async (input) => {
    const res = await fetch(`${MCP_HTTP_BASE}/tool`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tool: 'should_wait_for_bus',
        input,
      }),
    }).then((r) => r.json());

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(res, null, 2),
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Transit MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
