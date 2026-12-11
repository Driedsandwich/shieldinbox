import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { inputSchema, outputSchema, runTool, toolDescription, toolName } from './tool.mjs';

const server = new McpServer({ name: 'shieldinbox', version: '1.0.0' });
server.registerTool(toolName, {
  description: toolDescription,
  inputSchema,
  outputSchema,
  annotations: { readOnlyHint: true, openWorldHint: false, idempotentHint: true },
}, input => {
  try {
    const output = runTool(input);
    return {
      structuredContent: output,
      content: [{ type: 'text', text: JSON.stringify(output) }],
    };
  } catch (error) {
    return { isError: true, content: [{ type: 'text', text: error.message }] };
  }
});

await server.connect(new StdioServerTransport());
