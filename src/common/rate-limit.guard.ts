import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { RateLimitExceededException } from 'src/mcp/mcp.exceptions';

const limits = new Map<string, { count: number; reset: number }>();

@Injectable()
export class RateLimitGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<{ body: { tool: string } }>();
    const { tool } = request.body;

    const key = tool;
    const now = Date.now();

    const limit = limits.get(key) ?? {
      count: 0,
      reset: now + 60_000,
    };

    if (now > limit.reset) {
      limit.count = 0;
      limit.reset = now + 60_000;
    }

    limit.count += 1;
    limits.set(key, limit);

    if (limit.count > 20) {
      throw new RateLimitExceededException((limit.reset - now) / 1000);
    }

    return true;
  }
}
