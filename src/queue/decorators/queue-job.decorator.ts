import { applyDecorators, SetMetadata, UseInterceptors } from '@nestjs/common';
import { QueueJobInterceptor } from '../interceptors/queue-job.interceptor';

export const QUEUE_JOB = 'QUEUE_JOB';

export const QueueJob = (name: string) =>
	applyDecorators(SetMetadata(QUEUE_JOB, name), UseInterceptors(QueueJobInterceptor));
