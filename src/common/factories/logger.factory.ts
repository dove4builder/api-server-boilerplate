import { existsSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';

const ensureDirectory = (filePath: string) => {
	const dir = dirname(filePath);
	if (!existsSync(dir)) {
		mkdirSync(dir, { recursive: true });
	}
};

export const createAppLogger = () => {
	const logFiles = ['logs/error.log', 'logs/combined.log'];

	for (const file of logFiles) {
		ensureDirectory(file);
	}

	return WinstonModule.createLogger({
		level: 'info',
		format: winston.format.combine(
			winston.format.timestamp(),
			winston.format.errors({ stack: true }),
			winston.format.json(),
		),
		transports: [
			new winston.transports.Console({
				format: winston.format.combine(
					winston.format.colorize({ all: true }),
					winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss（SSS）' }),
					winston.format.printf(({ level, message, context, timestamp }) => {
						const ctx = context && context !== 'App' ? ` [${context}]` : '';
						const time = timestamp ? ` ${timestamp}` : '';
						return `${time}${level}: ${message}${ctx}`;
					}),
				),
			}),
			new winston.transports.File({ filename: logFiles[0], level: 'error' }),
			new winston.transports.File({ filename: logFiles[1] }),
		],
	});
};
