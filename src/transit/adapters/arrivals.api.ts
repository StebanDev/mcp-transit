import { Injectable } from '@nestjs/common';
import { CacheService } from 'src/common/cache.service';

interface ArrivalData {
  arrivals: { route: string; eta_seconds: number }[];
  last_gps_update_seconds: number;
}

@Injectable()
export class ArrivalsApiAdapter {
  constructor(private readonly cache: CacheService) {}

  async getArrivals(stopId: string, route: string) {
    const key = `${stopId}:${route}`;
    const cached = this.cache.get<ArrivalData>(key);

    if (cached) {
      return { ...cached, source: 'cache' as const };
    }

    // External API call would go here. For now, we mock the response.
    await new Promise((resolve) => setTimeout(resolve, 100)); // Simulate network delay
    const data = {
      arrivals: [
        { route, eta_seconds: Math.floor(Math.random() * 600) + 60 },
        { route, eta_seconds: Math.floor(Math.random() * 600) + 660 },
      ],
      last_gps_update_seconds: Math.floor(Math.random() * 360),
    };
    this.cache.set(key, data, 60_000);

    return {
      ...data,
      source: 'live' as const,
    };
  }
}
