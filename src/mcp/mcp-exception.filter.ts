import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { MCPException } from './mcp.exceptions';

@Catch()
export class MCPExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    // MCP domain errors
    if (exception instanceof MCPException) {
      const status = this.mapStatus(exception.code);

      return response.status(status).json({
        error: exception.code,
        message: exception.message,
        ...exception.details,
      });
    }

    // Unknown / real server error
    console.error('Unhandled exception:', exception);

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      error: 'internal_error',
      message: 'Unexpected server error',
    });
  }

  private mapStatus(code: string): number {
    switch (code) {
      case 'invalid_input':
        return HttpStatus.BAD_REQUEST;
      case 'tool_not_found':
        return HttpStatus.NOT_FOUND;
      case 'rate_limit_exceeded':
        return HttpStatus.TOO_MANY_REQUESTS;
      default:
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }
  }
}
