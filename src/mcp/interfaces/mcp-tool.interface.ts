export interface MCPTool<Input = any, Output = any> {
  name: string;
  description: string;
  inputSchema: Record<string, any>;
  execute(input: Input): Promise<Output>;
}
