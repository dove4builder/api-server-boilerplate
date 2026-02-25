import { Injectable, Logger } from '@nestjs/common';
import { HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PrismaHealthIndicator extends HealthIndicator {
	private logger = new Logger(PrismaHealthIndicator.name);
	constructor(private readonly prismaService: PrismaService) {
		super();
	}

	async isHealthy(key: string): Promise<HealthIndicatorResult> {
		// 通过简单查询验证数据库连通性
		try {
			await this.prismaService.$queryRaw`SELECT 1`;
			return this.getStatus(key, true);
		} catch (_e) {
			// 记录失败并返回 unhealthy 状态
			this.logger.error('Prisma check failed', PrismaHealthIndicator.name);
			return this.getStatus(key, false);
		}
	}
}
