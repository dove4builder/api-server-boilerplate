import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { RedisConfigModule } from '@src/configs/redis.module';
import { RedisConfigService } from '@src/configs/redis.service';
import { APP_QUEUE } from './queue.constants';
import { QueueController } from './queue.controller';
import { QueueJobInterceptor } from './interceptors/queue-job.interceptor';
import { QueueProcessor } from './queue.processor';
import { QueueService } from './queue.service';

@Module({
	imports: [
		RedisConfigModule,
		BullModule.forRootAsync({
			imports: [RedisConfigModule],
			inject: [RedisConfigService],
			useFactory: (redisConfig: RedisConfigService) => ({
				redis: redisConfig.getRedisOptions(),
			}),
		}),
		BullModule.registerQueue({ name: APP_QUEUE }),
	],
	controllers: [QueueController],
	providers: [QueueService, QueueProcessor, QueueJobInterceptor],
	exports: [QueueService],
})
export class QueueModule {}
