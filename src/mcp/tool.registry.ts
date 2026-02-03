import { Injectable } from '@nestjs/common';
import { MCPTool } from './tool.interface';
import { ToolNotFoundException } from './mcp.exceptions';

@Injectable()
export class ToolRegistry {
  private tools = new Map<string, MCPTool<any, any>>();

  register(tool: MCPTool<any, any>) {
    this.tools.set(tool.name, tool);
  }

  get(toolName: string): MCPTool<any, any> {
    const tool = this.tools.get(toolName);
    if (!tool) {
      throw new ToolNotFoundException(toolName);
    }
    return tool;
  }

  list() {
    return Array.from(this.tools.values()).map((t) => ({
      name: t.name,
      description: t.description,
      inputSchema: t.inputSchema,
    }));
  }
}
