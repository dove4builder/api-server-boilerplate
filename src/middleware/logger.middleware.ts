import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
	private readonly logger = new Logger(LoggerMiddleware.name);
	use(req: Request, res: Response, next: (error?: unknown) => void) {
		const start = Date.now();
		res.on('finish', () => {
			const duration = Date.now() - start;
			this.logger.log(
				`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`,
				LoggerMiddleware.name,
			);
		});
		next();
	}
}
