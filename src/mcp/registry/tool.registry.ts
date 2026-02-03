import { Injectable } from '@nestjs/common';
import { MCPTool } from '../interfaces/mcp-tool.interface';

@Injectable()
export class ToolRegistry {
  private tools = new Map<string, MCPTool>();

  register(tool: MCPTool) {
    this.tools.set(tool.name, tool);
  }

  list() {
    return Array.from(this.tools.values()).map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
    }));
  }

  get(name: string): MCPTool | undefined {
    return this.tools.get(name);
  }
}
