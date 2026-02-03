import { Module, OnModuleInit } from '@nestjs/common';
import { MCPService } from './mcp.service';
import { MCPController } from './mcp.controller';
import { ToolRegistry } from './tool.registry';
import { TransitModule } from '../transit/transit.module';
import { GetNextArrivalTool } from '../transit/tools/get-next-arrival.tool';
import { ShouldWaitForBusTool } from 'src/transit/tools/should-wait-for-bus.tool';

@Module({
  imports: [TransitModule],
  controllers: [MCPController],
  providers: [MCPService, ToolRegistry],
})
export class MCPModule implements OnModuleInit {
  constructor(
    private readonly registry: ToolRegistry,
    private readonly getNextArrival: GetNextArrivalTool,
    private readonly shouldWaitForBus: ShouldWaitForBusTool,
  ) {}

  onModuleInit() {
    this.registry.register(this.getNextArrival);
    this.registry.register(this.shouldWaitForBus);
  }
}
