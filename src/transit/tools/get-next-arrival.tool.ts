import { Injectable } from '@nestjs/common';
import { z } from 'zod';
import { MCPTool } from '../../mcp/tool.interface';
import { ArrivalsApiAdapter } from '../adapters/arrivals.api';
import { ArrivalInfo } from '../models/arrival.model';

const InputSchema = z.object({
  route: z.string().min(1),
  stop: z.string().min(1),
});

type Input = z.infer<typeof InputSchema>;

@Injectable()
export class GetNextArrivalTool implements MCPTool<Input, ArrivalInfo> {
  name = 'get_next_arrival';
  description =
    'Fetches the next bus arrival information for a given route and stop';
  inputSchema = InputSchema;

  constructor(private readonly arrivalsApi: ArrivalsApiAdapter) {}

  async execute(input: Input): Promise<ArrivalInfo> {
    const parsed = InputSchema.parse(input);

    const data = await this.arrivalsApi.getArrivals(parsed.stop, parsed.route);

    const [next, following] = data.arrivals;

    let reliability: ArrivalInfo['reliability'] = 'high';
    if (data.last_gps_update_seconds > 180) reliability = 'medium';
    if (data.last_gps_update_seconds > 300) reliability = 'low';

    return {
      route: parsed.route,
      nextBusMinutes: Math.round(next.eta_seconds / 60),
      followingBusMinutes: following
        ? Math.round(following.eta_seconds / 60)
        : undefined,
      reliability,
      dataSource: data.source,
    };
  }
}
