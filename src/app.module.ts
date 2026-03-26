import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { AccessTokenGuard } from './auth/guards/access-token.guard';
import { CrudSampleModule } from './crud-sample/crud-sample.module';
import { HealthModule } from './health/health.module';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { PermissionModule } from './permission/permission.module';
import { PrismaModule } from './prisma/prisma.module';
import { QueueModule } from './queue/queue.module';
import { TenantModule } from './tenant/tenant.module';
import { UserModule } from './user/user.module';

@Module({
	// 组合业务模块与基础设施模块
	imports: [
		// core module
		PrismaModule,
		// base module
		AuthModule,
		HealthModule,
		PermissionModule,
		QueueModule,
		UserModule,
		CrudSampleModule,
		TenantModule,
	],
	// 注册全局 Provider
	providers: [
		{
			// 全局鉴权守卫（支持 IsPublic 与角色控制）
			provide: APP_GUARD,
			useClass: AccessTokenGuard,
		},
	],
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		// 全局请求日志中间件
		consumer.apply(LoggerMiddleware).forRoutes('*');
	}
}
