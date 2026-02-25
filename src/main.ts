import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { createAppLogger } from './common/factories/logger.factory';
import { AppModule } from '@src/app.module';
import { PORT } from './configs/env-vars';
import { ZodValidationPipe, cleanupOpenApiDoc } from 'nestjs-zod';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
	const logger = createAppLogger();
	// 创建 Nest 应用并注入自定义日志
	const app = await NestFactory.create(AppModule, { logger });
	app.enableShutdownHooks();
	// 全局启用 Zod 校验管道
	app.useGlobalPipes(new ZodValidationPipe());
	app.useGlobalFilters(new AllExceptionsFilter());
	// 读取端口配置并设置默认值
	const port = PORT;

	// 配置 Swagger 文档与鉴权方案
	const config = new DocumentBuilder()
		.setTitle('Nest backend framework')
		.setDescription('The Nestjs REST API backend framework')
		.setVersion('1.0')
		.addTag('Auth')
		.addTag('Others')
		.addBearerAuth(
			{ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
			'access-token',
		)
		.addBearerAuth(
			{ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
			'refresh-token',
		)
		.build();
	// 生成并清理 OpenAPI 文档
	const document = SwaggerModule.createDocument(app, config);
	SwaggerModule.setup('/docs', app, cleanupOpenApiDoc(document));
	// 启动 HTTP 服务
	await app.listen(port);
	// 输出启动信息
	const startupTop = '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ STARTUP ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━';
	logger.log(startupTop, 'App');
	logger.log(`Server running on http://localhost:${port}`, 'App');
	logger.log(`OpenAPI docs running on http://localhost:${port}/docs`, 'App');
}
bootstrap();
