import { Global, Module } from '@nestjs/common';
import { PrismaHealthIndicator } from './health/prisma.health';
import { PrismaService } from './prisma.service';

@Global()
@Module({
	// 提供 Prisma 服务与健康检查指标
	providers: [PrismaService, PrismaHealthIndicator],
	exports: [PrismaService, PrismaHealthIndicator],
})
export class PrismaModule {}
