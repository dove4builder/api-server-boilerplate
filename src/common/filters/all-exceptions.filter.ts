import {
	ArgumentsHost,
	Catch,
	ExceptionFilter,
	HttpException,
	HttpStatus,
	Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
	private readonly logger = new Logger(AllExceptionsFilter.name);

	catch(exception: unknown, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();
		const request = ctx.getRequest<Request>();
		const isHttpException = exception instanceof HttpException;
		const status = isHttpException
			? exception.getStatus()
			: HttpStatus.INTERNAL_SERVER_ERROR;
		const exceptionResponse = isHttpException ? exception.getResponse() : null;
		const payload =
			typeof exceptionResponse === 'string' ? { message: exceptionResponse } : exceptionResponse;
		const message =
			(Array.isArray((payload as { message?: string[] })?.message)
				? (payload as { message?: string[] }).message
				: (payload as { message?: string | string[] })?.message) ??
			'Internal server error';
		const error =
			(payload as { error?: string })?.error ??
			HttpStatus[status] ??
			'Internal Server Error';

		const logBody = {
			status,
			method: request.method,
			path: request.originalUrl,
			message,
		};

		const isServerError = status >= 500;
		if (exception instanceof Error) {
			const errorBody = isServerError ? { ...logBody, stack: exception.stack } : logBody;
			if (isServerError) {
				this.logger.error(errorBody);
			} else {
				this.logger.warn(errorBody);
			}
		} else if (isServerError) {
			this.logger.error(logBody);
		} else {
			this.logger.warn(logBody);
		}

		response.status(status).json({
			statusCode: status,
			timestamp: new Date().toISOString(),
			path: request.originalUrl,
			method: request.method,
			message,
			error,
		});
	}
}
