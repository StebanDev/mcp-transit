import { Module } from '@nestjs/common';
import { ArrivalsApiAdapter } from './adapters/arrivals.api';
import { GetNextArrivalTool } from './tools/get-next-arrival.tool';
import { ShouldWaitForBusTool } from './tools/should-wait-for-bus.tool';
import { CacheService } from 'src/common/cache.service';

@Module({
  providers: [
    ArrivalsApiAdapter,
    GetNextArrivalTool,
    ShouldWaitForBusTool,
    CacheService,
  ],
  exports: [GetNextArrivalTool, ShouldWaitForBusTool],
})
export class TransitModule {}
