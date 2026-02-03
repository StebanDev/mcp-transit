import { ZodSchema } from 'zod';

export interface MCPTool<Input, Output> {
  name: string;
  description: string;
  inputSchema: ZodSchema<Input>;
  execute(input: Input): Promise<Output>;
}
