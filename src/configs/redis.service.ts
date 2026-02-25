import { Injectable } from '@nestjs/common';
import {
	REDIS_DB,
	REDIS_HOST,
	REDIS_PASSWORD,
	REDIS_PORT,
} from './env-vars';

@Injectable()
export class RedisConfigService {
	getRedisOptions() {
		const port = Number(REDIS_PORT ?? 6379);
		const db = Number(REDIS_DB ?? 0);
		return {
			host: REDIS_HOST ?? '127.0.0.1',
			port: Number.isNaN(port) ? 6379 : port,
			password: REDIS_PASSWORD || undefined,
			db: Number.isNaN(db) ? 0 : db,
		};
	}
}
