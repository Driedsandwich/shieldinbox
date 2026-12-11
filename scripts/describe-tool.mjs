import { writeFileSync } from 'node:fs';
import { z } from 'zod';
import { inputSchema, outputSchema, toolDescription, toolName } from './tool.mjs';

writeFileSync(new URL('../public/agent.json', import.meta.url), JSON.stringify({
  name: 'ShieldInbox',
  version: '1.0.0',
  category: 'Safety & Accessibility',
  instructions: './llms.txt',
  transports: {
    cli: { command: 'node', args: ['scripts/cli.mjs'] },
    mcp: { type: 'stdio', command: 'node', args: ['scripts/mcp.mjs'] },
  },
  tools: [{ name: toolName, description: toolDescription, inputSchema: z.toJSONSchema(inputSchema), outputSchema: z.toJSONSchema(outputSchema) }],
}, null, 2) + '\n');
