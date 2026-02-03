import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MCPLoggingInterceptor } from './common/mcp-logging.interceptor';
import { MCPExceptionFilter } from './mcp/mcp-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new MCPLoggingInterceptor());
  app.useGlobalFilters(new MCPExceptionFilter());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
