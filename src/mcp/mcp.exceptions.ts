export abstract class MCPException extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly details?: Record<string, any>,
  ) {
    super(message);
  }
}

export class ToolNotFoundException extends MCPException {
  constructor(toolName: string) {
    super('tool_not_found', `Tool "${toolName}" does not exist`, {
      tool: toolName,
    });
  }
}

export class InvalidToolInputException extends MCPException {
  constructor(message: string, details?: Record<string, any>) {
    super('invalid_input', message, details);
  }
}

export class RateLimitExceededException extends MCPException {
  constructor(retryAfterSeconds: number) {
    super('rate_limit_exceeded', 'Too many requests', { retryAfterSeconds });
  }
}
