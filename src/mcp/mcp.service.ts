import { Injectable } from '@nestjs/common';
import { ToolRegistry } from './tool.registry';
import { MCPTool } from './tool.interface';
import { ZodError } from 'zod';
import { InvalidToolInputException } from './mcp.exceptions';

@Injectable()
export class MCPService {
  constructor(private readonly registry: ToolRegistry) {}

  async executeTool<Input, Output>(
    toolName: string,
    input: Input,
  ): Promise<Output> {
    const tool = this.registry.get(toolName) as MCPTool<Input, Output>;

    let parsedInput: Input;
    try {
      parsedInput = tool.inputSchema.parse(input);
    } catch (err) {
      if (err instanceof ZodError) {
        throw new InvalidToolInputException(
          err.issues[0]?.message ?? 'Invalid input',
          { issues: err.issues },
        );
      }
      throw err;
    }

    return tool.execute(parsedInput);
  }

  listTools() {
    return this.registry.list();
  }
}
