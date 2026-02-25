import {
	CallHandler,
	ExecutionContext,
	Injectable,
	NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable, from } from 'rxjs';
import { QUEUE_JOB } from '../decorators/queue-job.decorator';
import { QueueService } from '../queue.service';

@Injectable()
export class QueueJobInterceptor implements NestInterceptor {
	constructor(
		private readonly reflector: Reflector,
		private readonly queueService: QueueService,
	) {}

	intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
		const jobName = this.reflector.get<string>(
			QUEUE_JOB,
			context.getHandler(),
		);
		if (!jobName) {
			return next.handle();
		}
		const request = context.switchToHttp().getRequest();
		const data = {
			body: request.body,
			params: request.params,
			query: request.query,
			user: request.user,
		};
		return from(this.queueService.enqueue({ name: jobName, data }));
	}
}
