import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { APP_QUEUE } from './queue.constants';

@Processor(APP_QUEUE)
export class QueueProcessor {
	@Process()
	async handle(job: Job) {
		return {
			id: job.id,
			name: job.name,
			data: job.data,
		};
	}
}
