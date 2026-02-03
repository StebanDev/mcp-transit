import { Body, Controller, Post, Get, UseGuards } from '@nestjs/common';
import { MCPService } from './mcp.service';
import { RateLimitGuard } from 'src/common/rate-limit.guard';
import { TransitAvailabilityGuard } from 'src/common/transit-availability.guard';

@Controller('mcp')
@UseGuards(RateLimitGuard, TransitAvailabilityGuard)
export class MCPController {
  constructor(private readonly mcpService: MCPService) {}

  @Get('tools')
  listTools() {
    return this.mcpService.listTools();
  }

  @Post('tool')
  async callTool(
    @Body()
    body: {
      tool: string;
      input: any;
    },
  ) {
    return this.mcpService.executeTool(body.tool, body.input);
  }
}
