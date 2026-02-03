import { Injectable } from '@nestjs/common';
import { z } from 'zod';
import { MCPTool } from '../../mcp/tool.interface';
import { ArrivalsApiAdapter } from '../adapters/arrivals.api';

const InputSchema = z.object({
  route: z.string(),
  stop: z.string(),
  maxWaitMinutes: z.number().min(1).max(60),
});

type Input = z.infer<typeof InputSchema>;

interface Decision {
  decision: 'wait' | 'no_wait';
  reason: string;
  confidence: number;
}

@Injectable()
export class ShouldWaitForBusTool implements MCPTool<Input, Decision> {
  name = 'should_wait_for_bus';
  description =
    'Decides whether to wait for the bus or not based on arrival times';
  inputSchema = InputSchema;

  constructor(private readonly arrivalsApi: ArrivalsApiAdapter) {}

  async execute(input: Input): Promise<Decision> {
    const parsed = InputSchema.parse(input);

    const data = await this.arrivalsApi.getArrivals(parsed.stop, parsed.route);

    const next = data.arrivals[0];
    const etaMinutes = next.eta_seconds / 60;

    if (etaMinutes <= parsed.maxWaitMinutes) {
      return {
        decision: 'wait',
        reason: `The bus arrives in ${Math.round(etaMinutes)} minutes`,
        confidence: 0.85,
      };
    }

    return {
      decision: 'no_wait',
      reason: `Estimated wait time (${Math.round(
        etaMinutes,
      )} min) exceeds the acceptable maximum`,
      confidence: 0.75,
    };
  }
}
